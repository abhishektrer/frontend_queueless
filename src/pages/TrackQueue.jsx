import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiUsers, FiClock, FiTrendingUp } from 'react-icons/fi';
import { getCurrentQueue } from '../services/appointmentService';
import { getMyAppointments } from '../services/appointmentService';
import {
  initializeSocket,
  joinCategory,
  leaveCategory,
  onQueueUpdated,
  onTokenCalled,
  onAppointmentBooked,
  onAppointmentCancelled,
  offAllEvents,
} from '../socket/socketClient';
import AIChatWidget from '../components/AIChatWidget';

const CATEGORIES = ['Hospital', 'Bank', 'Salon'];

const TrackQueue = () => {
  const [selectedCategory, setSelectedCategory] = useState('Hospital');
  const [queueData, setQueueData] = useState(null);
  const [myAppointments, setMyAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    // Initialize socket connection
    initializeSocket();

    fetchQueueData();
    fetchMyAppointments();

    // Join the category room
    joinCategory(selectedCategory);

    // Listen to real-time events
    onQueueUpdated((data) => {
      console.log('🔄 Queue updated:', data);
      if (data.category === selectedCategory) {
        fetchQueueData();
        fetchMyAppointments();
        showNotification('Queue updated!', '🔄');
      }
    });

    onTokenCalled((data) => {
      console.log('📢 Token called:', data);
      if (data.category === selectedCategory) {
        fetchQueueData();
        showNotification(`Token #${data.tokenNumber} is being served!`, '📢');
      }
    });

    onAppointmentBooked((data) => {
      console.log('🎫 New appointment:', data);
      if (data.category === selectedCategory) {
        fetchQueueData();
        showNotification(`New token booked: #${data.tokenNumber}`, '🎫');
      }
    });

    onAppointmentCancelled((data) => {
      console.log('❌ Appointment cancelled:', data);
      if (data.category === selectedCategory) {
        fetchQueueData();
        fetchMyAppointments();
        showNotification(`Token #${data.tokenNumber} cancelled`, '❌');
      }
    });

    // Cleanup on unmount or category change
    return () => {
      leaveCategory(selectedCategory);
      offAllEvents();
    };
  }, [selectedCategory]);

  const showNotification = (message, icon) => {
    setNotification({ message, icon });
    setTimeout(() => setNotification(null), 3000);
  };

  const fetchQueueData = async () => {
    try {
      const data = await getCurrentQueue(selectedCategory);
      setQueueData(data.queue);
    } catch (error) {
      console.error('Error fetching queue:', error);
      toast.error('Failed to load queue data');
    } finally {
      setLoading(false);
    }
  };

  const fetchMyAppointments = async () => {
    try {
      const data = await getMyAppointments();
      setMyAppointments(
        data.appointments.filter(
          (apt) => apt.category === selectedCategory && apt.status === 'waiting'
        )
      );
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  const calculatePeopleAhead = (tokenNumber) => {
    if (!queueData || !queueData.currentServing) return 'Calculating...';
    const ahead = tokenNumber - queueData.currentServing - 1;
    return ahead > 0 ? ahead : 'Next in line!';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass rounded-2xl p-8">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-white"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Track Queue</h1>
          <p className="text-white/70">Real-time queue status and your position</p>
        </motion.div>

        {/* Category Selection */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedCategory(cat)}
              className={`glass-strong p-6 rounded-2xl text-center transition-all ${
                selectedCategory === cat
                  ? 'bg-white/30 ring-2 ring-white'
                  : 'hover:bg-white/10'
              }`}
            >
              <div className="text-4xl mb-2">
                {cat === 'Hospital' && '🏥'}
                {cat === 'Bank' && '🏦'}
                {cat === 'Salon' && '💇'}
              </div>
              <div className="text-white font-bold">{cat}</div>
            </motion.button>
          ))}
        </div>

        {/* Queue Status Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-strong rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-white/70">Currently Serving</div>
              <FiTrendingUp className="text-green-400 text-2xl" />
            </div>
            <div className="text-5xl font-bold text-white mb-2">
              {queueData?.currentServing || '-'}
            </div>
            <div className="text-white/60 text-sm">Token Number</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-strong rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-white/70">Waiting</div>
              <FiUsers className="text-yellow-400 text-2xl" />
            </div>
            <div className="text-5xl font-bold text-white mb-2">
              {queueData?.waitingCount || 0}
            </div>
            <div className="text-white/60 text-sm">People in Queue</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-strong rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-white/70">Next Token</div>
              <FiClock className="text-blue-400 text-2xl" />
            </div>
            <div className="text-5xl font-bold text-white mb-2">
              {queueData?.nextToken || '-'}
            </div>
            <div className="text-white/60 text-sm">Up Next</div>
          </motion.div>
        </div>

        {/* My Active Appointments in This Category */}
        {myAppointments.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-strong rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Your Active Appointments
            </h2>
            <div className="space-y-4">
              {myAppointments.map((appointment) => (
                <div
                  key={appointment._id}
                  className="glass rounded-xl p-6 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-6">
                    <div className="glass px-6 py-4 rounded-xl">
                      <div className="text-4xl font-bold text-white">
                        {`#${appointment.tokenNumber}`}
                      </div>
                    </div>

                    <div>
                      <div className="text-white font-bold text-lg mb-1">
                        {appointment.serviceType}
                      </div>
                      <div className="text-white/60 text-sm">
                        Priority: {appointment.priority}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-white/60 text-xs mb-1">People Ahead</div>
                      <div className="text-2xl font-bold text-yellow-400">
                        {typeof calculatePeopleAhead(appointment.tokenNumber) ===
                        'number'
                          ? calculatePeopleAhead(appointment.tokenNumber)
                          : calculatePeopleAhead(appointment.tokenNumber)}
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-white/60 text-xs mb-1">Est. Wait</div>
                      <div className="text-2xl font-bold text-blue-400">
                        {appointment.estimatedWaitTime}m
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* No Active Appointments */}
        {myAppointments.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-strong rounded-2xl p-12 text-center"
          >
            <div className="text-6xl mb-4">👁️</div>
            <h3 className="text-2xl font-bold text-white mb-2">
              No Active Appointments
            </h3>
            <p className="text-white/70 mb-6">
              Book an appointment in {selectedCategory} to track your position
            </p>
            <motion.a
              href="/book-appointment"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-3 rounded-xl text-white font-semibold"
            >
              Book Now
            </motion.a>
          </motion.div>
        )}

        {/* Auto-refresh indicator */}
        <div className="text-center text-white/50 text-sm mt-6">
          🔌 Real-time updates enabled via Socket.IO
        </div>

        {/* Live Notification Toast */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.9 }}
              className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50"
            >
              <div className="glass-strong px-8 py-4 rounded-2xl shadow-2xl flex items-center space-x-3">
                <span className="text-3xl">{notification.icon}</span>
                <span className="text-white font-semibold text-lg">
                  {notification.message}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* AI Chat Widget */}
      <AIChatWidget />
    </div>
  );
};

export default TrackQueue;

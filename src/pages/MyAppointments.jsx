import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiClock, FiCheckCircle, FiXCircle, FiAlertCircle } from 'react-icons/fi';
import { getMyAppointments, cancelAppointment } from '../services/appointmentService';
import {
  initializeSocket,
  onQueueUpdated,
  onTokenCalled,
  offAllEvents,
} from '../socket/socketClient';
import AIChatWidget from '../components/AIChatWidget';

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    // Initialize socket
    initializeSocket();

    fetchAppointments();

    // Listen to real-time updates
    onQueueUpdated(() => {
      console.log('🔄 Queue updated - refreshing appointments');
      fetchAppointments();
    });

    onTokenCalled((data) => {
      console.log('📢 Token called:', data);
      toast.info(`Token #${data.tokenNumber} is being served!`);
      fetchAppointments();
    });

    return () => {
      offAllEvents();
    };
  }, []);

  const fetchAppointments = async () => {
    try {
      const data = await getMyAppointments();
      setAppointments(data.appointments);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    setCancelling(id);
    try {
      await cancelAppointment(id);
      toast.success('Appointment cancelled successfully');
      fetchAppointments(); // Refresh list
    } catch (error) {
      console.error('Cancel error:', error);
      toast.error(error.response?.data?.message || 'Failed to cancel appointment');
    } finally {
      setCancelling(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'waiting':
        return 'text-yellow-400';
      case 'serving':
        return 'text-blue-400';
      case 'completed':
        return 'text-green-400';
      case 'cancelled':
        return 'text-red-400';
      default:
        return 'text-white';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'waiting':
        return <FiClock />;
      case 'serving':
        return <FiAlertCircle />;
      case 'completed':
        return <FiCheckCircle />;
      case 'cancelled':
        return <FiXCircle />;
      default:
        return null;
    }
  };

  const getPriorityBadge = (priority) => {
    const badges = {
      emergency: { label: 'Emergency', color: 'bg-red-500', icon: '🚨' },
      senior: { label: 'Senior', color: 'bg-yellow-500', icon: '👴' },
      normal: { label: 'Normal', color: 'bg-blue-500', icon: '👤' },
    };
    return badges[priority] || badges.normal;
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
          <h1 className="text-4xl font-bold text-white mb-2">My Appointments</h1>
          <p className="text-white/70">View and manage your bookings</p>
        </motion.div>

        {appointments.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-strong rounded-2xl p-12 text-center"
          >
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-2xl font-bold text-white mb-2">
              No Appointments Yet
            </h3>
            <p className="text-white/70 mb-6">
              Book your first appointment to get started
            </p>
            <motion.a
              href="/book-appointment"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-3 rounded-xl text-white font-semibold"
            >
              Book Appointment
            </motion.a>
          </motion.div>
        ) : (
          <div className="grid gap-6">
            {appointments.map((appointment, index) => (
              <motion.div
                key={appointment._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-strong rounded-2xl p-6 hover:bg-white/10 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="glass px-6 py-3 rounded-xl">
                        <div className="text-3xl font-bold text-white">
                          {`#${appointment.tokenNumber}`}
                        </div>
                      </div>

                      <div>
                        <div className="text-white font-bold text-xl">
                          {appointment.category} - {appointment.serviceType}
                        </div>
                        <div className="text-white/60 text-sm">
                          {new Date(appointment.bookingTime).toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="glass p-3 rounded-xl">
                        <div className="text-white/60 text-xs mb-1">Status</div>
                        <div
                          className={`flex items-center space-x-2 font-semibold ${getStatusColor(
                            appointment.status
                          )}`}
                        >
                          {getStatusIcon(appointment.status)}
                          <span className="capitalize">{appointment.status}</span>
                        </div>
                      </div>

                      <div className="glass p-3 rounded-xl">
                        <div className="text-white/60 text-xs mb-1">Priority</div>
                        <div className="flex items-center space-x-2">
                          <span>{getPriorityBadge(appointment.priority).icon}</span>
                          <span className="text-white font-semibold capitalize">
                            {appointment.priority}
                          </span>
                        </div>
                      </div>

                      <div className="glass p-3 rounded-xl">
                        <div className="text-white/60 text-xs mb-1">Est. Wait</div>
                        <div className="text-white font-semibold">
                          {appointment.estimatedWaitTime} mins
                        </div>
                      </div>

                      <div className="glass p-3 rounded-xl">
                        <div className="text-white/60 text-xs mb-1">Category</div>
                        <div className="text-white font-semibold">
                          {appointment.category === 'Hospital' && '🏥'}
                          {appointment.category === 'Bank' && '🏦'}
                          {appointment.category === 'Salon' && '💇'}
                          <span className="ml-2">{appointment.category}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {appointment.status === 'waiting' && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCancel(appointment._id)}
                      disabled={cancelling === appointment._id}
                      className="glass px-4 py-2 rounded-xl text-red-400 font-semibold hover:bg-red-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed ml-4"
                    >
                      {cancelling === appointment._id ? 'Cancelling...' : 'Cancel'}
                    </motion.button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* AI Chat Widget */}
      <AIChatWidget />
    </div>
  );
};

export default MyAppointments;

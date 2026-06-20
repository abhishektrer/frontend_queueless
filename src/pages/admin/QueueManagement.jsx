import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiPhone, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { getAllAppointmentsAdmin, callNextToken, completeAppointment, markNoShow } from '../../services/adminService';
import { initializeSocket, onQueueUpdated, offAllEvents } from '../../socket/socketClient';

const QueueManagement = () => {
  const [category, setCategory] = useState('Hospital');
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    initializeSocket();
    fetchAppointments();
    
    onQueueUpdated(() => {
      fetchAppointments();
    });

    return () => offAllEvents();
  }, [category]);

  const fetchAppointments = async () => {
    try {
      const res = await getAllAppointmentsAdmin({ category, status: 'waiting' });
      setAppointments(res.data.appointments);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleCallNext = async () => {
    setLoading(true);
    try {
      const res = await callNextToken({ category });
      toast.success(res.data.message);
      fetchAppointments();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error calling next token');
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (id) => {
    try {
      const res = await completeAppointment(id);
      toast.success(res.data.message);
      fetchAppointments();
    } catch (error) {
      toast.error('Error completing appointment');
    }
  };

  const handleNoShow = async (id) => {
    try {
      const res = await markNoShow(id);
      toast.success(res.data.message);
      fetchAppointments();
    } catch (error) {
      toast.error('Error marking no-show');
    }
  };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Queue Management</h1>
          <p className="text-white/70">Call and manage appointments</p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex gap-4 mb-8">
          {['Hospital', 'Bank', 'Salon'].map((cat) => (
            <motion.button key={cat} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => setCategory(cat)}
              className={`glass px-6 py-3 rounded-xl font-semibold transition-all ${
                category === cat ? 'bg-white/30 ring-2 ring-white' : 'hover:bg-white/10'
              }`}>
              <span className="text-white">{cat}</span>
            </motion.button>
          ))}
        </div>

        {/* Call Next Button */}
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          onClick={handleCallNext} disabled={loading || appointments.length === 0}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 py-4 rounded-xl text-white font-bold text-lg mb-8 disabled:opacity-50">
          <FiPhone className="inline mr-2" />
          {loading ? 'Calling...' : 'Call Next Token'}
        </motion.button>

        {/* Appointments List */}
        <div className="space-y-4">
          {appointments.length === 0 ? (
            <div className="glass-strong rounded-2xl p-12 text-center">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-2xl font-bold text-white mb-2">No Appointments Waiting</h3>
              <p className="text-white/70">All appointments have been served</p>
            </div>
          ) : (
            appointments.map((apt, index) => (
              <motion.div key={apt._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }} className="glass-strong rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="glass px-6 py-4 rounded-xl">
                      <div className="text-4xl font-bold text-white">{`#${apt.tokenNumber}`}</div>
                    </div>
                    <div>
                      <div className="text-white font-bold text-xl">{apt.serviceType}</div>
                      <div className="text-white/60">{apt.userId?.name || 'Unknown'}</div>
                      <div className="text-white/50 text-sm">{apt.userId?.phoneNumber}</div>
                    </div>
                    <div className={`px-4 py-2 rounded-xl ${
                      apt.priority === 'emergency' ? 'bg-red-500' :
                      apt.priority === 'senior' ? 'bg-yellow-500' : 'bg-blue-500'
                    }`}>
                      <span className="text-white font-semibold capitalize">{apt.priority}</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    {apt.status === 'serving' && (
                      <>
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          onClick={() => handleComplete(apt._id)}
                          className="glass px-4 py-2 rounded-xl text-green-400 font-semibold hover:bg-green-500/20">
                          <FiCheckCircle className="inline mr-2" />Complete
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          onClick={() => handleNoShow(apt._id)}
                          className="glass px-4 py-2 rounded-xl text-red-400 font-semibold hover:bg-red-500/20">
                          <FiXCircle className="inline mr-2" />No Show
                        </motion.button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default QueueManagement;

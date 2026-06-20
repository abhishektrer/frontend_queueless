import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiPhone, FiShield } from 'react-icons/fi';
import AIChatWidget from '../components/AIChatWidget';

const Dashboard = () => {
  const { userData } = useAuth();

  const stats = [
    { label: 'Total Bookings', value: '0', icon: '📅' },
    { label: 'Completed', value: '0', icon: '✅' },
    { label: 'Pending', value: '0', icon: '⏳' },
    { label: 'Cancelled', value: '0', icon: '❌' },
  ];

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back, {userData?.name}! 👋
          </h1>
          <p className="text-white/70">Here's your dashboard overview</p>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-2xl p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Profile Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-center space-x-4">
              <div className="glass p-3 rounded-xl">
                <FiUser className="text-2xl text-white" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Full Name</p>
                <p className="text-white font-semibold">{userData?.name}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="glass p-3 rounded-xl">
                <FiMail className="text-2xl text-white" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Email</p>
                <p className="text-white font-semibold">{userData?.email}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="glass p-3 rounded-xl">
                <FiPhone className="text-2xl text-white" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Phone Number</p>
                <p className="text-white font-semibold">
                  {userData?.phoneNumber || 'Not provided'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="glass p-3 rounded-xl">
                <FiShield className="text-2xl text-white" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Role</p>
                <p className="text-white font-semibold capitalize">
                  {userData?.role}
                  {userData?.role === 'admin' && (
                    <span className="ml-2 bg-yellow-500 text-xs px-2 py-1 rounded-full font-bold">
                      ADMIN
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass-strong rounded-2xl p-6 text-center card-hover"
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-strong rounded-2xl p-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <a href="/book-appointment">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="glass p-6 rounded-xl text-white font-semibold text-left hover:bg-white/10 transition-all w-full"
              >
                <div className="text-3xl mb-2">📅</div>
                <div>Book Appointment</div>
                <div className="text-white/60 text-sm mt-1">Schedule your visit</div>
              </motion.button>
            </a>

            <a href="/my-appointments">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="glass p-6 rounded-xl text-white font-semibold text-left hover:bg-white/10 transition-all w-full"
              >
                <div className="text-3xl mb-2">📋</div>
                <div>My Appointments</div>
                <div className="text-white/60 text-sm mt-1">View all bookings</div>
              </motion.button>
            </a>

            <a href="/track-queue">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="glass p-6 rounded-xl text-white font-semibold text-left hover:bg-white/10 transition-all w-full"
              >
                <div className="text-3xl mb-2">👁️</div>
                <div>Track Queue</div>
                <div className="text-white/60 text-sm mt-1">Real-time updates</div>
              </motion.button>
            </a>
          </div>
        </motion.div>

        {/* Phase 2 Complete Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 glass p-6 rounded-2xl text-center"
        >
          <p className="text-white/80">
            🚀 <strong>Phase 2 Complete!</strong> Queue management with priority system is now live!
          </p>
        </motion.div>
      </div>

      {/* AI Chat Widget - Floating in bottom-right corner */}
      <AIChatWidget />
    </div>
  );
};

export default Dashboard;

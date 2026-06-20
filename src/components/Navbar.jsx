import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiUser, FiChevronDown } from 'react-icons/fi';
import { FaHospital, FaUniversity, FaCut, FaBrain, FaTachometerAlt, FaList, FaCalendarPlus, FaCalendarCheck, FaClock } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import NotificationBell from './NotificationBell';

const Navbar = () => {
  const { currentUser, userData, logout } = useAuth();
  const navigate = useNavigate();
  const [showAdminMenu, setShowAdminMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const adminMenuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: FaTachometerAlt },
    { path: '/admin/ai-insights', label: 'AI Insights', icon: FaBrain },
    { path: '/admin/queue', label: 'Queue Management', icon: FaList },
    { path: '/admin/hospitals', label: 'Hospitals', icon: FaHospital },
    { path: '/admin/banks', label: 'Banks', icon: FaUniversity },
    { path: '/admin/salons', label: 'Salons', icon: FaCut },
  ];

  const userMenuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FaTachometerAlt },
    { path: '/book-appointment', label: 'Book Appointment', icon: FaCalendarPlus },
    { path: '/my-appointments', label: 'My Appointments', icon: FaCalendarCheck },
    { path: '/track-queue', label: 'Track Queue', icon: FaClock },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass-strong sticky top-0 z-50 shadow-lg"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.3 }}
              className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center"
            >
              <span className="text-2xl">🎯</span>
            </motion.div>
            <span className="text-2xl font-bold text-white">
              QueueLess<span className="text-pink-300">AI</span>
            </span>
          </Link>

          <div className="flex items-center space-x-6">
            {currentUser ? (
              <>
                {userData?.role === 'admin' ? (
                  <div className="relative">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowAdminMenu(!showAdminMenu)}
                      className="flex items-center space-x-2 text-white hover:text-pink-300 transition-colors font-medium"
                    >
                      <span>Admin Panel</span>
                      <FiChevronDown className={`transition-transform ${showAdminMenu ? 'rotate-180' : ''}`} />
                    </motion.button>

                    <AnimatePresence>
                      {showAdminMenu && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute right-0 mt-2 w-56 bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700"
                          onMouseLeave={() => setShowAdminMenu(false)}
                        >
                          {adminMenuItems.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              onClick={() => setShowAdminMenu(false)}
                              className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-gray-700 transition-colors"
                            >
                              <item.icon className="text-pink-400" />
                              <span className="font-medium">{item.label}</span>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <div className="relative">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center space-x-2 text-white hover:text-pink-300 transition-colors font-medium"
                    >
                      <span>My Account</span>
                      <FiChevronDown className={`transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                    </motion.button>

                    <AnimatePresence>
                      {showUserMenu && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute right-0 mt-2 w-56 bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700"
                          onMouseLeave={() => setShowUserMenu(false)}
                        >
                          {userMenuItems.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              onClick={() => setShowUserMenu(false)}
                              className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-gray-700 transition-colors"
                            >
                              <item.icon className="text-pink-400" />
                              <span className="font-medium">{item.label}</span>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                <div className="flex items-center space-x-3">
                  {/* Notification Bell - Only for regular users */}
                  {userData?.role !== 'admin' && <NotificationBell />}
                  
                  <div className="glass px-4 py-2 rounded-xl flex items-center space-x-2">
                    <FiUser className="text-white" />
                    <span className="text-white font-medium">
                      {userData?.name || 'User'}
                    </span>
                    {userData?.role === 'admin' && (
                      <span className="bg-yellow-500 text-xs px-2 py-1 rounded-full font-bold">
                        ADMIN
                      </span>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLogout}
                    className="glass px-4 py-2 rounded-xl flex items-center space-x-2 hover:bg-red-500/20 transition-colors"
                  >
                    <FiLogOut className="text-white" />
                    <span className="text-white font-medium">Logout</span>
                  </motion.button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-white hover:text-pink-300 transition-colors font-medium"
                  >
                    Login
                  </motion.button>
                </Link>

                <Link to="/register">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="glass px-6 py-2 rounded-xl text-white font-semibold hover:bg-white/20 transition-all"
                  >
                    Get Started
                  </motion.button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import { FiMail, FiLock, FiUser } from 'react-icons/fi';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userData = await login(email, password);
      
      // Check if user is admin
      if (userData.role === 'admin') {
        toast.success('Admin login successful! 🎉');
        navigate('/admin/dashboard');
      } else {
        toast.error('Access denied. Admin credentials required.');
        // Optionally logout non-admin users
      }
    } catch (error) {
      console.error('Admin Login Error:', error);
      toast.error(error.message || 'Invalid admin credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        {/* Admin Badge */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-500 to-orange-600 px-6 py-3 rounded-full mb-4"
          >
            <span className="text-3xl">👨‍💼</span>
            <span className="text-white font-bold text-xl">Admin Portal</span>
          </motion.div>
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back, Admin</h2>
          <p className="text-white/70">Sign in to access the admin dashboard</p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-strong p-8 rounded-2xl shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Admin Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiMail className="text-white/50" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-yellow-500 transition-all"
                  placeholder="admin@queueless.ai"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiLock className="text-white/50" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-yellow-500 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-yellow-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Signing In...
                </div>
              ) : (
                '🔐 Sign In as Admin'
              )}
            </motion.button>
          </form>

          {/* Links */}
          <div className="mt-6 text-center space-y-3">
            <p className="text-white/70 text-sm">
              Don't have admin account?{' '}
              <Link
                to="/admin/register"
                className="text-yellow-400 hover:text-yellow-300 font-semibold"
              >
                Register as Admin
              </Link>
            </p>
            <p className="text-white/50 text-sm">
              <Link
                to="/login"
                className="hover:text-white transition-colors"
              >
                ← Back to User Login
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 glass p-4 rounded-xl text-center"
        >
          <p className="text-white/70 text-sm">
            🔒 Admin access grants full control over queue management, analytics, and system settings
          </p>
        </motion.div>

        {/* Demo Credentials Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-2 border-yellow-500/50 p-5 rounded-xl"
        >
          <p className="text-yellow-300 font-bold text-sm mb-3 flex items-center justify-center gap-2">
            <span>🎯</span> DEMO CREDENTIALS FOR TESTING
          </p>
          <div className="space-y-2 text-white/90 text-sm mb-3">
            <p>📧 Email: <span className="font-mono bg-black/30 px-2 py-1 rounded">admin@demo.com</span></p>
            <p>🔐 Password: <span className="font-mono bg-black/30 px-2 py-1 rounded">admin123</span></p>
          </div>
          <div className="bg-orange-900/30 border border-yellow-400/30 rounded-lg p-3 text-xs text-yellow-100/90 space-y-1">
            <p className="font-semibold text-yellow-300">ℹ️ About Authentication:</p>
            <p>• ✅ <span className="font-semibold">Real-time implementation</span> with Firebase & MongoDB</p>
            <p>• ✅ Supports <span className="font-semibold">Email/Password + Google OAuth</span></p>
            <p>• ⚠️ If Firebase/API keys face issues, use demo credentials above</p>
            <p>• 🎯 Demo accounts ensure <span className="font-semibold">full feature access</span> for evaluation</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;

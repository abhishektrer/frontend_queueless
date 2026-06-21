import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import { FiMail, FiLock, FiUser, FiPhone } from 'react-icons/fi';

const AdminRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    adminCode: '',
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  // Secret admin code (you can change this)
  const ADMIN_SECRET_CODE = 'ADMIN2024';

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate admin code
    if (formData.adminCode !== ADMIN_SECRET_CODE) {
      toast.error('Invalid admin registration code!');
      return;
    }

    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }

    // Validate password length
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters!');
      return;
    }

    setLoading(true);

    try {
      // Register with role as admin
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phoneNumber: formData.phoneNumber,
        role: 'admin',
        adminCode: formData.adminCode, // Send admin code to backend
      });

      toast.success('Admin account created successfully! 🎉');
      navigate('/admin/dashboard');
    } catch (error) {
      console.error('Admin Registration Error:', error);
      toast.error(error.message || 'Registration failed');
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
            <span className="text-white font-bold text-xl">Admin Registration</span>
          </motion.div>
          <h2 className="text-3xl font-bold text-white mb-2">Create Admin Account</h2>
          <p className="text-white/70">Get full access to system management</p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-strong p-8 rounded-2xl shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiUser className="text-white/50" />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="glass w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-yellow-500 transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiMail className="text-white/50" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="glass w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-yellow-500 transition-all"
                  placeholder="admin@queueless.ai"
                  required
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiPhone className="text-white/50" />
                </div>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="glass w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-yellow-500 transition-all"
                  placeholder="+91 9876543210"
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
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="glass w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-yellow-500 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiLock className="text-white/50" />
                </div>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="glass w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-yellow-500 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Admin Secret Code */}
            <div>
              <label className="block text-white text-sm font-medium mb-2 flex items-center gap-2">
                🔐 Admin Registration Code
                <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded">Required</span>
              </label>
              <input
                type="text"
                name="adminCode"
                value={formData.adminCode}
                onChange={handleChange}
                className="glass w-full px-4 py-3 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-yellow-500 transition-all"
                placeholder="Enter admin code"
                required
              />
              <p className="text-xs text-white/50 mt-1">
                💡 For demo: Use <code className="bg-white/10 px-2 py-1 rounded">ADMIN2024</code>
              </p>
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
                  Creating Account...
                </div>
              ) : (
                '✨ Create Admin Account'
              )}
            </motion.button>
          </form>

          {/* Links */}
          <div className="mt-6 text-center space-y-3">
            <p className="text-white/70 text-sm">
              Already have admin account?{' '}
              <Link
                to="/admin/login"
                className="text-yellow-400 hover:text-yellow-300 font-semibold"
              >
                Sign In
              </Link>
            </p>
            <p className="text-white/50 text-sm">
              <Link
                to="/register"
                className="hover:text-white transition-colors"
              >
                ← Register as User Instead
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 glass p-4 rounded-xl"
        >
          <p className="text-white/70 text-sm text-center">
            🛡️ <strong>Admin Access Includes:</strong> Full dashboard, AI insights, queue management, CRUD operations for hospitals/banks/salons
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminRegister;

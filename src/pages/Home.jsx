import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock, FiUsers, FiZap, FiTrendingUp } from 'react-icons/fi';

const Home = () => {
  const features = [
    {
      icon: <FiClock className="text-4xl" />,
      title: 'Save Time',
      description: 'No more physical queues. Book your slot and arrive when it\'s your turn.',
    },
    {
      icon: <FiUsers className="text-4xl" />,
      title: 'Real-Time Updates',
      description: 'Get live updates on queue status and estimated wait times.',
    },
    {
      icon: <FiZap className="text-4xl" />,
      title: 'AI-Powered',
      description: 'Smart predictions and recommendations powered by Google Gemini AI.',
    },
    {
      icon: <FiTrendingUp className="text-4xl" />,
      title: 'Smart Analytics',
      description: 'Track patterns and optimize service delivery with data insights.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h1
            className="text-6xl md:text-7xl font-bold text-white mb-6"
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            Skip The Line,
            <br />
            <span className="bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent">
              Save Your Time
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-white/80 mb-12 max-w-2xl mx-auto"
          >
            QueueLess AI revolutionizes queue management with smart booking,
            real-time updates, and AI-powered predictions. Say goodbye to waiting!
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex gap-4">
              <Link to="/register">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass-strong px-8 py-4 rounded-2xl text-white font-bold text-lg hover:shadow-2xl transition-all"
                >
                  Get Started Free 🚀
                </motion.button>
              </Link>

              <Link to="/login">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass px-8 py-4 rounded-2xl text-white font-bold text-lg hover:shadow-2xl transition-all"
                >
                  Sign In
                </motion.button>
              </Link>
            </div>

            <Link to="/admin/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-500 to-orange-600 px-6 py-3 rounded-xl text-white font-bold flex items-center gap-2 shadow-lg hover:shadow-yellow-500/50 transition-all"
              >
                <span className="text-xl">👨‍💼</span>
                Admin Portal
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-white text-center mb-16"
        >
          Why Choose QueueLess AI?
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass-strong p-8 rounded-2xl text-center card-hover"
            >
              <div className="text-pink-300 mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-white/70">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-white text-center mb-16"
        >
          Available Services
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {['🏥 Hospitals', '🏦 Banks', '💇 Salons'].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.05 }}
              className="glass-strong p-10 rounded-2xl text-center card-hover"
            >
              <div className="text-6xl mb-4">{service.split(' ')[0]}</div>
              <h3 className="text-2xl font-bold text-white">
                {service.split(' ')[1]}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-strong p-16 rounded-3xl text-center"
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Save Time?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Join thousands of users who are skipping the line!
          </p>
          <Link to="/register">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-pink-500 to-purple-600 px-10 py-4 rounded-2xl text-white font-bold text-lg shadow-2xl hover:shadow-pink-500/50 transition-all"
            >
              Start Now - It's Free! ✨
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Demo Credentials Section */}
      <section className="container mx-auto px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600/30 to-purple-600/30 border-2 border-white/20 p-8 rounded-3xl"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-6 flex items-center justify-center gap-3">
            <span className="text-3xl">🎯</span>
            Quick Access - Demo Credentials
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* User Demo */}
            <div className="glass-strong p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">👤</span>
                <h4 className="text-lg font-bold text-blue-300">User Account</h4>
              </div>
              <div className="space-y-2 text-white/90 text-sm">
                <p>📧 <span className="font-mono bg-black/30 px-3 py-1 rounded">user@demo.com</span></p>
                <p>🔐 <span className="font-mono bg-black/30 px-3 py-1 rounded">user123</span></p>
              </div>
              <p className="text-blue-200/70 text-xs mt-3">
                Access user dashboard, book appointments, track queues
              </p>
            </div>

            {/* Admin Demo */}
            <div className="glass-strong p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">👨‍💼</span>
                <h4 className="text-lg font-bold text-yellow-300">Admin Account</h4>
              </div>
              <div className="space-y-2 text-white/90 text-sm">
                <p>📧 <span className="font-mono bg-black/30 px-3 py-1 rounded">admin@demo.com</span></p>
                <p>🔐 <span className="font-mono bg-black/30 px-3 py-1 rounded">admin123</span></p>
              </div>
              <p className="text-yellow-200/70 text-xs mt-3">
                Access admin portal, queue management, AI insights, analytics
              </p>
            </div>
          </div>

          <p className="text-white/60 text-center text-sm mt-6">
            💡 These demo accounts are pre-configured for easy testing and demonstration purposes
          </p>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;

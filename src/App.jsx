import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import { initializeSocket } from './socket/socketClient';
import ProtectedRoute from './routes/ProtectedRoute';
import Navbar from './components/Navbar';
import NotificationPopup from './components/NotificationPopup';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import BookAppointment from './pages/BookAppointment';
import MyAppointments from './pages/MyAppointments';
import TrackQueue from './pages/TrackQueue';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLogin from './pages/admin/AdminLogin';
import AdminRegister from './pages/admin/AdminRegister';
import QueueManagement from './pages/admin/QueueManagement';
import Hospitals from './pages/admin/Hospitals';
import Banks from './pages/admin/Banks';
import Salons from './pages/admin/Salons';
import AIInsights from './pages/admin/AIInsights';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    // Initialize socket connection when app loads
    initializeSocket();
    
    // Load OneSignal SDK (gracefully handle if blocked by ad blocker)
    const script = document.createElement('script');
    script.src = 'https://cdn.onesignal.com/sdks/OneSignalSDK.js';
    script.async = true;
    script.onerror = () => {
      console.log('ℹ️ OneSignal SDK blocked (ad blocker detected). Email & website notifications will still work!');
    };
    document.head.appendChild(script);
    
    return () => {
      // Cleanup
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <AuthProvider>
        <div className="min-h-screen">
          <Navbar />
          <NotificationPopup />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/book-appointment"
              element={
                <ProtectedRoute>
                  <BookAppointment />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-appointments"
              element={
                <ProtectedRoute>
                  <MyAppointments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/track-queue"
              element={
                <ProtectedRoute>
                  <TrackQueue />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/register" element={<AdminRegister />} />
            <Route
              path="/admin/queue"
              element={
                <ProtectedRoute>
                  <QueueManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/hospitals"
              element={
                <ProtectedRoute>
                  <Hospitals />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/banks"
              element={
                <ProtectedRoute>
                  <Banks />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/salons"
              element={
                <ProtectedRoute>
                  <Salons />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/ai-insights"
              element={
                <ProtectedRoute>
                  <AIInsights />
                </ProtectedRoute>
              }
            />
          </Routes>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
          />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;

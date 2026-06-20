import { useState, useEffect } from 'react';
import { FaBell, FaTimes } from 'react-icons/fa';
import { useNotifications } from '../hooks/useNotifications';
import { useAuth } from '../context/AuthContext';

const NotificationPopup = () => {
  const { currentUser } = useAuth();
  const { requestNotificationPermission } = useNotifications();
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check if user has dismissed the popup before
    const dismissed = localStorage.getItem('notification_popup_dismissed');
    
    if (dismissed === 'true') {
      setIsDismissed(true);
      return;
    }

    // Show popup after user logs in
    if (currentUser && !isDismissed) {
      const timer = setTimeout(() => {
        // Check if OneSignal is already enabled
        if (typeof window.OneSignal !== 'undefined') {
          window.OneSignal.isPushNotificationsEnabled().then(isEnabled => {
            if (!isEnabled) {
              setIsVisible(true);
            }
          }).catch(() => {
            // If OneSignal check fails, show popup anyway
            setIsVisible(true);
          });
        } else {
          // OneSignal not available (blocked), show popup with email option
          setIsVisible(true);
        }
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [currentUser, isDismissed]);

  const handleEnable = async () => {
    const success = await requestNotificationPermission();
    if (success) {
      setIsVisible(false);
    }
  };

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('notification_popup_dismissed', 'true');
    setIsDismissed(true);
  };

  const handleRemindLater = () => {
    setIsVisible(false);
    // Don't set dismissed flag, so it can show again later
  };

  if (!isVisible || !currentUser) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        {/* Popup Card */}
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-slideIn">
          {/* Close Button */}
          <button
            onClick={handleDismiss}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FaTimes className="text-xl" />
          </button>

          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <FaBell className="text-white text-4xl animate-bounce" />
            </div>
          </div>

          {/* Content */}
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              Never Miss Your Turn!
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Enable notifications to receive reminders when your turn is approaching. 
              We'll notify you when only <strong>2 people</strong> are ahead of you.
            </p>
            <p className="text-sm text-blue-600 mt-2">
              📧 Email notifications are always enabled by default!
            </p>
          </div>

          {/* Features */}
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span><strong>Email alerts</strong> - Always enabled, works offline</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span><strong>Real-time website notifications</strong> - Instant alerts while browsing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span><strong>Push notifications</strong> - Works even with closed browser (optional)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>You can disable anytime in settings</span>
              </li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleEnable}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Enable Notifications
            </button>
            
            <div className="flex gap-3">
              <button
                onClick={handleRemindLater}
                className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Remind Later
              </button>
              <button
                onClick={handleDismiss}
                className="flex-1 bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Not Now
              </button>
            </div>
          </div>

          <p className="text-xs text-gray-400 text-center mt-4">
            We respect your privacy. No spam, only important queue updates.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default NotificationPopup;

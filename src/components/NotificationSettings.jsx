import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FaBell, FaEnvelope, FaMobileAlt, FaGlobe, FaSave, FaCheckCircle } from 'react-icons/fa';
import {
  getNotificationSettings,
  updateNotificationSettings,
  sendTestNotification,
} from '../services/notificationService';

const NotificationSettings = () => {
  const [settings, setSettings] = useState({
    email: true,
    push: true,
    website: true,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasOneSignal, setHasOneSignal] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await getNotificationSettings();
      if (response.data.success) {
        setSettings(response.data.settings);
        setHasOneSignal(!!response.data.oneSignalPlayerId);
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
      toast.error('Failed to load notification settings');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = (channel) => {
    setSettings(prev => ({
      ...prev,
      [channel]: !prev[channel],
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await updateNotificationSettings(settings);
      if (response.data.success) {
        toast.success('Settings updated successfully');
      }
    } catch (error) {
      console.error('Failed to save settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleTestNotification = async (type) => {
    try {
      toast.info(`Sending test ${type} notification...`);
      const response = await sendTestNotification(type);
      
      if (response.data.success) {
        const result = response.data.results[type];
        if (result.success) {
          toast.success(`Test ${type} notification sent! Check your ${type === 'email' ? 'inbox' : 'device'}.`);
        } else {
          toast.error(result.message);
        }
      }
    } catch (error) {
      console.error('Test notification error:', error);
      toast.error('Failed to send test notification');
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <FaBell className="text-purple-600" />
          Notification Settings
        </h2>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FaSave />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <p className="text-gray-600 mb-6">
        Choose how you want to receive queue reminders when your turn is approaching.
      </p>

      <div className="space-y-4">
        {/* Website Notifications */}
        <div className="border border-gray-200 rounded-lg p-5 hover:border-purple-300 transition-colors">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaGlobe className="text-blue-600 text-xl" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-800">Website Notifications</h3>
                  <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">
                    Real-time
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Get instant notifications while browsing the website. Shows pop-up alerts in real-time.
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500">Status:</span>
                  {settings.website ? (
                    <span className="text-xs text-green-600 flex items-center gap-1">
                      <FaCheckCircle /> Active
                    </span>
                  ) : (
                    <span className="text-xs text-gray-400">Disabled</span>
                  )}
                </div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
              <input
                type="checkbox"
                checked={settings.website}
                onChange={() => handleToggle('website')}
                className="sr-only peer"
              />
              <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
          </div>
        </div>

        {/* Email Notifications */}
        <div className="border border-gray-200 rounded-lg p-5 hover:border-purple-300 transition-colors">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaEnvelope className="text-green-600 text-xl" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-800">Email Notifications</h3>
                  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-medium">
                    Offline support
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Receive queue reminders via email. Works even when you're not on the website.
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500">Status:</span>
                  {settings.email ? (
                    <span className="text-xs text-green-600 flex items-center gap-1">
                      <FaCheckCircle /> Active
                    </span>
                  ) : (
                    <span className="text-xs text-gray-400">Disabled</span>
                  )}
                  {settings.email && (
                    <button
                      onClick={() => handleTestNotification('email')}
                      className="text-xs text-blue-600 hover:text-blue-800 underline ml-2"
                    >
                      Send Test Email
                    </button>
                  )}
                </div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
              <input
                type="checkbox"
                checked={settings.email}
                onChange={() => handleToggle('email')}
                className="sr-only peer"
              />
              <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
          </div>
        </div>

        {/* Push Notifications */}
        <div className="border border-gray-200 rounded-lg p-5 hover:border-purple-300 transition-colors">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaMobileAlt className="text-purple-600 text-xl" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-800">Push Notifications</h3>
                  <span className="bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full font-medium">
                    Mobile + Desktop
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Get push notifications on your phone or desktop. Works even when browser is closed.
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500">Status:</span>
                  {hasOneSignal && settings.push ? (
                    <span className="text-xs text-green-600 flex items-center gap-1">
                      <FaCheckCircle /> Active
                    </span>
                  ) : !hasOneSignal ? (
                    <span className="text-xs text-orange-600">Not configured</span>
                  ) : (
                    <span className="text-xs text-gray-400">Disabled</span>
                  )}
                  {hasOneSignal && settings.push && (
                    <button
                      onClick={() => handleTestNotification('push')}
                      className="text-xs text-blue-600 hover:text-blue-800 underline ml-2"
                    >
                      Send Test Push
                    </button>
                  )}
                </div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
              <input
                type="checkbox"
                checked={settings.push}
                onChange={() => handleToggle('push')}
                className="sr-only peer"
                disabled={!hasOneSignal}
              />
              <div className={`w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-purple-600 ${!hasOneSignal ? 'opacity-50 cursor-not-allowed' : ''}`}></div>
            </label>
          </div>
          {!hasOneSignal && (
            <div className="mt-3 bg-orange-50 border border-orange-200 rounded p-3">
              <p className="text-xs text-orange-700">
                💡 Enable push notifications from the popup prompt to use this feature.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>ℹ️ How it works:</strong> You'll receive a notification when only <strong>2 people or fewer</strong> are ahead of you in the queue. This gives you approximately 10 minutes to arrive at your appointment.
        </p>
      </div>
    </div>
  );
};

export default NotificationSettings;

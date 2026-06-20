import api from './api';

// Get notification settings
export const getNotificationSettings = () => api.get('/users/notifications/settings');

// Update notification settings
export const updateNotificationSettings = (settings) => 
  api.put('/users/notifications/settings', settings);

// Register OneSignal device
export const registerOneSignalDevice = (playerId) => 
  api.post('/users/notifications/register-device', { playerId });

// Get notification history
export const getNotificationHistory = () => api.get('/users/notifications/history');

// Send test notification
export const sendTestNotification = (type) => 
  api.post('/users/notifications/test', { type });

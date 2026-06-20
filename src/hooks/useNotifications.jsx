import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getSocket } from '../socket/socketClient';
import { toast } from 'react-toastify';

/**
 * Custom hook for managing notifications
 * Handles Socket.IO events, OneSignal, and notification state
 */
export const useNotifications = () => {
  const { currentUser } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Initialize OneSignal
  const initializeOneSignal = useCallback(async () => {
    try {
      // Check if OneSignal is available
      if (typeof window.OneSignal === 'undefined') {
        console.log('⏳ OneSignal SDK not loaded (may be blocked by ad blocker)');
        return null;
      }

      await window.OneSignal.init({
        appId: import.meta.env.VITE_ONESIGNAL_APP_ID,
        allowLocalhostAsSecureOrigin: true,
      });

      console.log('✅ OneSignal initialized');

      // Get player ID if user is subscribed
      const isPushEnabled = await window.OneSignal.isPushNotificationsEnabled();
      
      if (isPushEnabled) {
        const playerId = await window.OneSignal.getUserId();
        console.log('✅ OneSignal Player ID:', playerId);
        return playerId;
      }

      return null;
    } catch (error) {
      console.log('ℹ️ OneSignal not available:', error.message);
      return null;
    }
  }, []);

  // Request notification permission
  const requestNotificationPermission = useCallback(async () => {
    try {
      if (typeof window.OneSignal === 'undefined') {
        toast.warning('Push notifications unavailable. Email notifications will still work!', {
          autoClose: 5000,
        });
        return false;
      }

      await window.OneSignal.showSlidedownPrompt();
      
      // Wait for user response
      const isPushEnabled = await window.OneSignal.isPushNotificationsEnabled();
      
      if (isPushEnabled) {
        const playerId = await window.OneSignal.getUserId();
        console.log('✅ Push notifications enabled, Player ID:', playerId);
        
        // Register device with backend
        const { registerOneSignalDevice } = await import('../services/notificationService');
        await registerOneSignalDevice(playerId);
        
        toast.success('Push notifications enabled! You\'ll receive alerts on this device.');
        return true;
      } else {
        toast.info('You can still receive email and website notifications');
        return false;
      }
    } catch (error) {
      console.log('ℹ️ Push notifications not available:', error.message);
      toast.info('Email and website notifications are still active!');
      return false;
    }
  }, []);

  // Handle queue reminder notification
  const handleQueueReminder = useCallback((data) => {
    console.log('🔔 Queue reminder received:', data);

    const notification = {
      id: Date.now(),
      type: 'queue_reminder',
      title: data.title,
      message: data.message,
      currentToken: data.currentToken,
      userToken: data.userToken,
      category: data.category,
      entityName: data.entityName,
      timestamp: new Date(),
      read: false,
    };

    // Add to notification list
    setNotifications(prev => [notification, ...prev]);
    setUnreadCount(prev => prev + 1);

    // Show toast notification
    toast.info(
      <div>
        <strong>🔔 {data.title}</strong>
        <p className="text-sm mt-1">Your turn is approaching!</p>
        <p className="text-xs mt-1">
          Current: {`#${data.currentToken}`} | Your Token: {`#${data.userToken}`}
        </p>
      </div>,
      {
        position: 'top-right',
        autoClose: 10000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      }
    );

    // Play notification sound (optional)
    try {
      const audio = new Audio('/notification.mp3');
      audio.play().catch(err => console.log('Audio play failed:', err));
    } catch (err) {
      console.log('Audio not available');
    }
  }, []);

  // Mark notification as read
  const markAsRead = useCallback((notificationId) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  }, []);

  // Clear all notifications
  const clearAll = useCallback(() => {
    setNotifications([]);
    setUnreadCount(0);
  }, []);

  // Listen to Socket.IO events
  useEffect(() => {
    if (!currentUser) return;

    const socket = getSocket();
    
    // Join user's personal room
    socket.emit('joinUser', currentUser._id || currentUser.uid);
    
    // Listen for queue reminders
    socket.on('queueReminder', handleQueueReminder);

    console.log('🔌 Notification socket listeners registered');

    return () => {
      socket.off('queueReminder', handleQueueReminder);
    };
  }, [currentUser, handleQueueReminder]);

  // Initialize OneSignal on mount
  useEffect(() => {
    if (currentUser) {
      // Small delay to ensure OneSignal script is loaded
      const timer = setTimeout(() => {
        initializeOneSignal();
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [currentUser, initializeOneSignal]);

  return {
    notifications,
    unreadCount,
    requestNotificationPermission,
    markAsRead,
    clearAll,
    initializeOneSignal,
  };
};

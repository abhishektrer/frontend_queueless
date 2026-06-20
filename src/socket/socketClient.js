import { io } from 'socket.io-client';

let socket = null;

// Initialize socket connection
export const initializeSocket = () => {
  if (!socket) {
    socket = io(import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000', {
      transports: ['websocket', 'polling'],
      autoConnect: true,
    });

    socket.on('connect', () => {
      console.log('✅ Socket connected:', socket.id);
    });

    socket.on('disconnect', () => {
      console.log('❌ Socket disconnected');
    });

    socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });
  }

  return socket;
};

// Get socket instance
export const getSocket = () => {
  if (!socket) {
    return initializeSocket();
  }
  return socket;
};

// Disconnect socket
export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
    console.log('Socket disconnected manually');
  }
};

// Join a category room
export const joinCategory = (category) => {
  const sock = getSocket();
  sock.emit('joinCategory', category);
  console.log(`📍 Joined ${category} room`);
};

// Leave a category room
export const leaveCategory = (category) => {
  const sock = getSocket();
  sock.emit('leaveCategory', category);
  console.log(`👋 Left ${category} room`);
};

// Listen to queue updated event
export const onQueueUpdated = (callback) => {
  const sock = getSocket();
  sock.on('queueUpdated', callback);
};

// Listen to token called event
export const onTokenCalled = (callback) => {
  const sock = getSocket();
  sock.on('tokenCalled', callback);
};

// Listen to appointment completed event
export const onAppointmentCompleted = (callback) => {
  const sock = getSocket();
  sock.on('appointmentCompleted', callback);
};

// Listen to appointment booked event
export const onAppointmentBooked = (callback) => {
  const sock = getSocket();
  sock.on('appointmentBooked', callback);
};

// Listen to appointment cancelled event
export const onAppointmentCancelled = (callback) => {
  const sock = getSocket();
  sock.on('appointmentCancelled', callback);
};

// Remove all listeners for an event
export const offEvent = (eventName) => {
  const sock = getSocket();
  sock.off(eventName);
};

// Remove all listeners
export const offAllEvents = () => {
  const sock = getSocket();
  sock.off('queueUpdated');
  sock.off('tokenCalled');
  sock.off('appointmentCompleted');
  sock.off('appointmentBooked');
  sock.off('appointmentCancelled');
};

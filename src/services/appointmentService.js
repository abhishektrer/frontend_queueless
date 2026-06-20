import api from './api';

// Get service types for a category
export const getServiceTypes = async (category) => {
  const response = await api.get(`/appointments/services/${category}`);
  return response.data;
};

// Create new appointment
export const createAppointment = async (appointmentData) => {
  const response = await api.post('/appointments', appointmentData);
  return response.data;
};

// Get my appointments
export const getMyAppointments = async () => {
  const response = await api.get('/appointments/my');
  return response.data;
};

// Get appointment by ID
export const getAppointmentById = async (id) => {
  const response = await api.get(`/appointments/${id}`);
  return response.data;
};

// Cancel appointment
export const cancelAppointment = async (id) => {
  const response = await api.put(`/appointments/${id}/cancel`);
  return response.data;
};

// Get current queue status
export const getCurrentQueue = async (category) => {
  const response = await api.get(`/appointments/queue/${category}`);
  return response.data;
};

// Get entities by category (Hospitals/Banks/Salons)
export const getEntitiesByCategory = async (category) => {
  const response = await api.get(`/appointments/entities/${category}`);
  return response.data;
};

// Get available slots for booking
export const getAvailableSlots = async (params) => {
  const response = await api.get('/appointments/slots', { params });
  return response.data;
};

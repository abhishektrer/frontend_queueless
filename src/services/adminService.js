import api from './api';

// Hospitals
export const getAllHospitals = () => api.get('/admin/hospitals');
export const getHospital = (id) => api.get(`/admin/hospitals/${id}`);
export const createHospital = (data) => api.post('/admin/hospitals', data);
export const updateHospital = (id, data) => api.put(`/admin/hospitals/${id}`, data);
export const deleteHospital = (id) => api.delete(`/admin/hospitals/${id}`);

// Banks
export const getAllBanks = () => api.get('/admin/banks');
export const createBank = (data) => api.post('/admin/banks', data);
export const updateBank = (id, data) => api.put(`/admin/banks/${id}`, data);
export const deleteBank = (id) => api.delete(`/admin/banks/${id}`);

// Salons
export const getAllSalons = () => api.get('/admin/salons');
export const createSalon = (data) => api.post('/admin/salons', data);
export const updateSalon = (id, data) => api.put(`/admin/salons/${id}`, data);
export const deleteSalon = (id) => api.delete(`/admin/salons/${id}`);

// Analytics
export const getDashboardStats = () => api.get('/admin/analytics/dashboard');
export const getCategoryAnalytics = (category) => api.get(`/admin/analytics/category/${category}`);
export const getCapacityPlanning = (category) => api.get(`/admin/analytics/capacity/${category}`);
export const getQueueStatus = () => api.get('/admin/analytics/queue-status');
export const getUserAnalytics = () => api.get('/admin/analytics/users');

// Queue Management
export const getAllAppointmentsAdmin = (params) => api.get('/admin/queue/appointments', { params });
export const callNextToken = (data) => api.post('/admin/queue/call-next', data);
export const completeAppointment = (id) => api.put(`/admin/queue/complete/${id}`);
export const markNoShow = (id) => api.put(`/admin/queue/no-show/${id}`);

// AI Features
export const getPredictedWaitTime = (data) => api.post('/admin/ai/predict-wait', data);
export const getCrowdForecast = (category) => api.get(`/admin/ai/crowd-forecast/${category}`);
export const getBestTimeRecommendation = (data) => api.post('/admin/ai/best-time', data);
export const getQueueOptimization = (category) => api.get(`/admin/ai/optimize-queue/${category}`);

import axios from 'axios';

// Detect if we're on a network IP and adjust API URL accordingly
const getApiBaseUrl = () => {
  const hostname = window.location.hostname;
  // If accessing from network IP, use that IP for backend too
  if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
    return `http://${hostname.split(':')[0]}:5000/api`;
  }
  return 'http://localhost:5000/api';
};

const API_BASE_URL = getApiBaseUrl();

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Staff APIs
export const staffAPI = {
  getAll: () => apiClient.get('/staff'),
  get: (id) => apiClient.get(`/staff/${id}`),
  create: (data) => apiClient.post('/staff', data),
  update: (id, data) => apiClient.put(`/staff/${id}`, data),
  delete: (id) => apiClient.delete(`/staff/${id}`),
};

// Table APIs
export const tableAPI = {
  getAll: () => apiClient.get('/tables'),
  get: (id) => apiClient.get(`/tables/${id}`),
  create: (data) => apiClient.post('/tables', data),
  update: (id, data) => apiClient.put(`/tables/${id}`, data),
  delete: (id) => apiClient.delete(`/tables/${id}`),
};

// Product APIs
export const productAPI = {
  getAll: (category) => apiClient.get('/products', { params: { category } }),
  get: (id) => apiClient.get(`/products/${id}`),
  create: (data) => apiClient.post('/products', data),
  update: (id, data) => apiClient.put(`/products/${id}`, data),
  updateStock: (id, data) => apiClient.put(`/products/${id}/stock`, data),
  delete: (id) => apiClient.delete(`/products/${id}`),
  checkLowStock: (threshold) => apiClient.get('/products/low-stock/check', { params: { threshold } }),
};

// Order APIs
export const orderAPI = {
  getAll: (params) => apiClient.get('/orders', { params }),
  get: (id) => apiClient.get(`/orders/${id}`),
  create: (data) => apiClient.post('/orders', data),
  addItem: (id, data) => apiClient.post(`/orders/${id}/add-item`, data),
  updateStatus: (id, data) => apiClient.put(`/orders/${id}/status`, data),
  delete: (id) => apiClient.delete(`/orders/${id}`),
};

// Analytics APIs
export const analyticsAPI = {
  getDaily: (date) => apiClient.get('/analytics/daily', { params: { date } }),
  getWeekly: (weeks_back) => apiClient.get('/analytics/weekly', { params: { weeks_back } }),
  getMonthly: (months_back) => apiClient.get('/analytics/monthly', { params: { months_back } }),
  getVAT: (period) => apiClient.get('/analytics/vat', { params: { period } }),
  getEntrance: (period) => apiClient.get('/analytics/entrance', { params: { period } }),
};

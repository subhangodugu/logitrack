import axios from 'axios';

// ── Axios instance with base config ──────────────────────────────────────────
// Uses relative URL so the React dev-server proxy forwards to the backend
const api = axios.create({
  baseURL: '/api',
  timeout: 15000,                       // 15-second timeout
  headers: { 'Content-Type': 'application/json' },
});

// ── Response interceptor — centralised error handling ────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      // Network error / backend not reachable
      console.error('[LogiTrack] Network error — is the backend running on port 8080?');
    } else if (error.response.status === 401) {
      // Session expired or unauthorized
      localStorage.removeItem('lt_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ── Auth ─────────────────────────────────────────────────────────────────────
export const loginAPI       = (data)         => api.post('/auth/login', data);
export const registerAPI    = (data)         => api.post('/auth/register', data);

// ── Cargo ────────────────────────────────────────────────────────────────────
export const createCargo    = (data)         => api.post('/cargo/create', data);
export const updateCargo    = (id, data)     => api.put(`/cargo/update/${id}`, data);
export const deleteCargo    = (id)           => api.delete(`/cargo/delete/${id}`);
export const assignToDriver = (cId, dId)     => api.put(`/cargo/assign/${cId}/driver/${dId}`);
export const getAllCargo     = ()            => api.get('/cargo/all');
export const getCargoById   = (id)           => api.get(`/cargo/${id}`);

// ── Driver ───────────────────────────────────────────────────────────────────
export const addDriver      = (data)         => api.post('/driver/add', data);
export const updateDriver   = (id, data)     => api.put(`/driver/update/${id}`, data);
export const deleteDriver   = (id)           => api.delete(`/driver/delete/${id}`);
export const getDriverById  = (id)           => api.get(`/driver/${id}`);
export const getAllDrivers   = ()            => api.get('/driver/all');

// ── Customer ─────────────────────────────────────────────────────────────────
export const trackCargo       = (id)         => api.get(`/customer/track/${id}`);
export const getCargoStatus   = (id)         => api.get(`/customer/status/${id}`);
export const getCustomerCargo = (email)      => api.get(`/customer/my-cargo?email=${email}`);

// ── Notifications ────────────────────────────────────────────────────────────
export const sendNotification = (data)       => api.post('/notification/send', data);
export const getAllNotifs      = ()          => api.get('/notification/all');
export const markRead         = (id)         => api.put(`/notification/read/${id}`);
export const markAllRead      = ()          => api.put('/notification/read-all');
export const deleteNotif      = (id)         => api.delete(`/notification/delete/${id}`);
export const getUnreadCount   = ()          => api.get('/notification/unread-count');

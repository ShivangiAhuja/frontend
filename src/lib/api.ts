import axios from 'axios';
import { API_BASE_URL } from './constants';
import { getToken, removeToken } from './auth';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      removeToken();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('auth-status-change'));
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;

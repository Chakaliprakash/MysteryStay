import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
});

// Request interceptor: attach JWT Bearer token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('mysterystay_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: single retry for transient cold-start/5xx errors on idempotent GETs
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    const status = error.response?.status;
    const isIdempotentGet = config?.method?.toLowerCase() === 'get';
    const isTransient = !status || status === 502 || status === 503 || status === 504 || error.code === 'ECONNABORTED';

    if (isIdempotentGet && isTransient && config && !config._retried) {
      config._retried = true;
      await new Promise((resolve) => setTimeout(resolve, 600));
      return api(config);
    }

    if (status === 401) {
      console.warn('Session expired or unauthorized request.');
    }
    return Promise.reject(error);
  }
);

export default api;

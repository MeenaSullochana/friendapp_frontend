import axios from 'axios';

const LOCAL_API = 'http://localhost:5000/api';
const RENDER_API = 'https://friendapp-backend-t2sf.onrender.com/api';

/** Local admin talks to the local API. Netlify (and any other host) talks to Render. */
export function resolveApiUrl() {
  const host = typeof window !== 'undefined' ? window.location.hostname : '';
  const isLocal = host === 'localhost' || host === '127.0.0.1';
  if (isLocal) return LOCAL_API;

  const configured = import.meta.env.VITE_API_URL;
  if (configured && !/localhost|127\.0\.0\.1/.test(configured)) return configured;
  return RENDER_API;
}

const api = axios.create({
  baseURL: resolveApiUrl(),
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;

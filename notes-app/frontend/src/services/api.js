import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Attach the stored JWT to every outgoing request, if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('notee_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Centralize "session expired" handling and give every failure a clear,
// human-readable message so the UI never has to guess what went wrong.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('notee_token');
      localStorage.removeItem('notee_user');
    }

    if (!error.response) {
      // The request never reached the server: backend not running,
      // wrong VITE_API_URL, or blocked by CORS.
      error.friendlyMessage =
        'Could not reach the server. Make sure the backend is running (npm run dev in the backend folder) and VITE_API_URL is correct.';
    } else {
      error.friendlyMessage = error.response.data?.message || 'Something went wrong. Please try again.';
    }

    return Promise.reject(error);
  }
);

export default api;

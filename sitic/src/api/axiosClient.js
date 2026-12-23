import axios from 'axios';
import { message } from 'antd';

const api = axios.create({
  baseURL: 'http://localhost:5018/api',
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('toir_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    if (response.config.responseType === 'blob') return response.data;
    return response.data?.data ?? response.data;
  },
  (error) => {
    const status = error.response?.status;
    const serverMsg = error.response?.data?.message || 'Ошибка соединения с сервером';

    if (status === 401) {
      localStorage.removeItem('toir_token');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    } else {
      message.error(serverMsg);
    }
    return Promise.reject(new Error(serverMsg));
  }
);

export default api;
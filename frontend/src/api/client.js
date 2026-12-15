import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api' });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('aula_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authApi = {
  login: (data) => api.post('/auth/login', data).then((r) => r.data),
  register: (data) => api.post('/auth/register', data).then((r) => r.data),
};
export const studentsApi = {
  list: () => api.get('/students').then((r) => r.data),
  create: (data) => api.post('/students', data).then((r) => r.data),
  update: (id, data) => api.put(`/students/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/students/${id}`),
};
export function getApiError(error) {
  return error.response?.data?.message || (error.code === 'ERR_NETWORK' ? 'No se pudo conectar con el servidor.' : 'Ocurrió un error. Inténtalo de nuevo.');
}

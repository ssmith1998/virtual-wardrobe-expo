import api from './api';

export const endpoints = {
  login: (data: { email: string; password: string }) =>
    api.post('/api/login', data),
  refreshToken: (data: { refreshToken: string }) =>
    api.post('/api/refresh', data),
  getUserProfile: () => api.get('/api/user/profile'),
  updateUserProfile: (data: any) => api.put('/api/user/profile', data),
};

export default endpoints;
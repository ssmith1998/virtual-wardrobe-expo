import api from './api';

export const endpoints = {
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  refreshToken: (data: { refreshToken: string }) =>
    api.post('/auth/refresh', data),
  getUserProfile: () => api.get('/user/profile'),
  updateUserProfile: (data: any) => api.put('/user/profile', data),
};

export default endpoints;
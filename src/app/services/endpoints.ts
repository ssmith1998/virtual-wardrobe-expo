import type { WardrobeItem, WardrobeItemUpdate } from '../../types/wardrobe';
import api from './api';

export const endpoints = {
  login: (data: { email: string; password: string }) =>
    api.post('/api/login', data),
  refreshToken: (data: { refreshToken: string }) =>
    api.post('/api/refresh', data),
  getUserProfile: async () => api.get('/api/user'),
  updateUserProfile: (data: any) => api.put('/api/user', data),
  getWardrobeItems: async () => api.get<WardrobeItem[]>('/api/wardrobe'),
  addWardrobeItem: (data: any) => api.post('/api/wardrobe/items', data),
  updateWardrobeItem: (id: string, data: WardrobeItemUpdate) =>
    api.put(`/api/clothing-items/${id}`, data),
  deleteWardrobeItem: (id: string) => api.delete(`/api/wardrobe/items/${id}`),
  getOutfitSuggestions: () => api.get('/api/outfits/suggestions'),
  getOutfitDetails: (id: string) => api.get(`/api/outfits/${id}`),
  createOutfit: (data: any) => api.post('/api/outfits', data),
  updateOutfit: (id: string, data: any) => api.put(`/api/outfits/${id}`, data),
  deleteOutfit: (id: string) => api.delete(`/api/outfits/${id}`),
};

export default endpoints;
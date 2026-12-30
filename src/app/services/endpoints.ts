import type { WardrobeItem, WardrobeItemForm } from '../../types/wardrobe';
import api from './api';

type NativeImageFileDescriptor = {
  uri: string;
  name: string;
  type: string;
};

function appendNativeImage(
  formData: FormData,
  image: NativeImageFileDescriptor
) {
  const nativeFormData = formData as FormData & {
    append(name: string, value: NativeImageFileDescriptor): void;
  };
  nativeFormData.append('image', image);
}

function createWardrobeItemFormData(item: WardrobeItemForm) {
  const formData = new FormData();
  formData.append('name', item.name);
  formData.append('description', item.description);

  if (item.image) {
    if (item.image.file) {
      formData.append('image', item.image.file);
    } else {
      const mimeType = item.image.mimeType ?? 'image/jpeg';
      const extension = mimeType.split('/')[1] || 'jpg';
      appendNativeImage(formData, {
        uri: item.image.uri,
        name: item.image.fileName ?? `wardrobe-image.${extension}`,
        type: mimeType,
      });
    }
  }

  return formData;
}

const multipartHeaders = {
  headers: { 'Content-Type': 'multipart/form-data' },
};

export const endpoints = {
  login: (data: { email: string; password: string }) =>
    api.post('/api/login', data),
  refreshToken: (data: { refreshToken: string }) =>
    api.post('/api/refresh', data),
  getUserProfile: async () => api.get('/api/user'),
  updateUserProfile: (data: any) => api.put('/api/user', data),
  getWardrobeItems: async () => api.get<WardrobeItem[]>('/api/wardrobe'),
  addWardrobeItem: (data: WardrobeItemForm) =>
    api.post<WardrobeItem>(
      '/api/clothing-items',
      createWardrobeItemFormData(data),
      multipartHeaders
    ),
  updateWardrobeItem: (id: string, data: WardrobeItemForm) =>
    api.put<WardrobeItem | undefined>(
      `/api/clothing-items/${id}`,
      createWardrobeItemFormData(data),
      multipartHeaders
    ),
  deleteWardrobeItem: (id: string) => api.delete(`/api/wardrobe/items/${id}`),
  getOutfitSuggestions: () => api.get('/api/outfits/suggestions'),
  getOutfitDetails: (id: string) => api.get(`/api/outfits/${id}`),
  createOutfit: (data: any) => api.post('/api/outfits', data),
  updateOutfit: (id: string, data: any) => api.put(`/api/outfits/${id}`, data),
  deleteOutfit: (id: string) => api.delete(`/api/outfits/${id}`),
};

export default endpoints;
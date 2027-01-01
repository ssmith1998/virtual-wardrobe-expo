import type {
  WardrobeImageUpload,
  WardrobeItem,
  WardrobeItemForm,
} from '../../types/wardrobe';
import api from './api';

type NativeFileDescriptor = {
  uri: string;
  name: string;
  type: string;
};

function appendNativeFile(
  formData: FormData,
  fieldName: string,
  file: NativeFileDescriptor
) {
  const nativeFormData = formData as FormData & {
    append(name: string, value: NativeFileDescriptor): void;
  };
  nativeFormData.append(fieldName, file);
}

function appendUpload(
  formData: FormData,
  fieldName: string,
  file: WardrobeImageUpload
) {
  if (file.file) {
    formData.append(fieldName, file.file);
    return;
  }

  const mimeType = file.mimeType ?? 'image/jpeg';
  const extension = mimeType.split('/')[1] || 'jpg';
  appendNativeFile(formData, fieldName, {
    uri: file.uri,
    name: file.fileName ?? `upload.${extension}`,
    type: mimeType,
  });
}

function createWardrobeItemFormData(item: WardrobeItemForm) {
  const formData = new FormData();
  formData.append('name', item.name);
  formData.append('description', item.description);

  if (item.image) {
    appendUpload(formData, 'image', item.image);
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
  deleteWardrobeItems: (ids: string[]) =>
    api.delete('/api/wardrobe/items', { data: { ids } }),
  getOutfitSuggestions: () => api.get('/api/outfits/suggestions'),
  recommendOutfits: (prompt: string, files: WardrobeImageUpload[]) => {
    const formData = new FormData();
    formData.append('prompt', prompt);
    files.forEach((file) => appendUpload(formData, 'files', file));

    return api.post<WardrobeItem[]>(
      '/api/outfits/recommend',
      formData,
      multipartHeaders
    );
  },
  getOutfitDetails: (id: string) => api.get(`/api/outfits/${id}`),
  createOutfit: (data: any) => api.post('/api/outfits', data),
  updateOutfit: (id: string, data: any) => api.put(`/api/outfits/${id}`, data),
  deleteOutfit: (id: string) => api.delete(`/api/outfits/${id}`),
};

export default endpoints;
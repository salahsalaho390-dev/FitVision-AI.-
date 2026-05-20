import { TryOnRequest, TryOnResult } from '@/types/fashion';
import api from './api';

export const fashionAPI = {
  // Virtual Try-On
  async virtualTryOn(data: TryOnRequest): Promise<TryOnResult> {
    const formData = new FormData();
    formData.append('userImage', data.userImage);
    formData.append('clothingImage', data.clothingImage);
    formData.append('clothingType', data.clothingType);

    const response = await api.post('/fashion/try-on', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Get trending looks
  async getTrendingLooks(page = 1): Promise<TryOnResult[]> {
    const response = await api.get(`/fashion/trending?page=${page}`);
    return response.data;
  },

  // Generate fashion reel
  async generateReel(outfit: string) {
    const response = await api.post('/fashion/generate-reel', { outfit });
    return response.data;
  },

  // Get AI styling recommendations
  async getStylingRecommendations(userImage: File) {
    const formData = new FormData();
    formData.append('userImage', userImage);

    const response = await api.post('/fashion/recommendations', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};

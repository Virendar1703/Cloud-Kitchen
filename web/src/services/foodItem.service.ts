import api from './api';
import { FoodItem } from '../types';

export const foodItemService = {
  async getAll(): Promise<FoodItem[]> {
    const response = await api.get<FoodItem[]>('/food-items');
    return response.data;
  },

  async getOne(id: string): Promise<FoodItem> {
    const response = await api.get<FoodItem>(`/food-items/${id}`);
    return response.data;
  },

  async getByKitchen(kitchenId: string): Promise<FoodItem[]> {
    const response = await api.get<FoodItem[]>(`/food-items/kitchen/${kitchenId}`);
    return response.data;
  },

  async create(data: Partial<FoodItem>): Promise<FoodItem> {
    const response = await api.post<FoodItem>('/food-items', data);
    return response.data;
  },

  async update(id: string, data: Partial<FoodItem>): Promise<FoodItem> {
    const response = await api.patch<FoodItem>(`/food-items/${id}`, data);
    return response.data;
  },

  async uploadImage(id: string, file: File): Promise<FoodItem> {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post<FoodItem>(
      `/food-items/${id}/upload-image`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/food-items/${id}`);
  },
};

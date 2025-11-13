import api from './api';
import { Kitchen } from '../types';

export const kitchenService = {
  async getAll(): Promise<Kitchen[]> {
    const response = await api.get<Kitchen[]>('/kitchens');
    return response.data;
  },

  async getOne(id: string): Promise<Kitchen> {
    const response = await api.get<Kitchen>(`/kitchens/${id}`);
    return response.data;
  },

  async getMyKitchens(): Promise<Kitchen[]> {
    const response = await api.get<Kitchen[]>('/kitchens/my/kitchens');
    return response.data;
  },

  async create(data: Partial<Kitchen>): Promise<Kitchen> {
    const response = await api.post<Kitchen>('/kitchens', data);
    return response.data;
  },

  async update(id: string, data: Partial<Kitchen>): Promise<Kitchen> {
    const response = await api.patch<Kitchen>(`/kitchens/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/kitchens/${id}`);
  },
};

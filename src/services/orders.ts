import { api, unwrapError } from './api';
import type { Order } from '@/types/api';

export const orderService = {
  async list(): Promise<Order[]> {
    try {
      const { data } = await api.get<Order[]>('/orders');
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async byId(id: number): Promise<Order> {
    try {
      const { data } = await api.get<Order>(`/orders/${id}`);
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async checkout(input: { addressId?: number; paymentMethod?: string }): Promise<Order> {
    try {
      const { data } = await api.post<Order>('/orders', input);
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
};

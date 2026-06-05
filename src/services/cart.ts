import { api, unwrapError } from './api';
import type { Cart } from '@/types/api';

export const cartService = {
  async get(): Promise<Cart> {
    try {
      const { data } = await api.get<Cart>('/cart');
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async add(productId: number, quantity = 1): Promise<Cart> {
    try {
      const { data } = await api.post<Cart>('/cart/items', { productId, quantity });
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async update(itemId: number, quantity: number): Promise<Cart> {
    try {
      const { data } = await api.patch<Cart>(`/cart/items/${itemId}`, { quantity });
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async remove(itemId: number): Promise<Cart> {
    try {
      const { data } = await api.delete<Cart>(`/cart/items/${itemId}`);
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async clear(): Promise<void> {
    try {
      await api.post('/cart/clear');
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
};

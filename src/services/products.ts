import { api, unwrapError } from './api';
import type { Product } from '@/types/api';

export interface ProductListParams {
  q?: string;
  skip?: number;
  take?: number;
  category?: string;
}

export const productService = {
  async list(params: ProductListParams = {}): Promise<{ items: Product[]; total: number }> {
    try {
      const { data } = await api.get<{ items: Product[]; total: number }>('/products', { params });
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async byId(id: number): Promise<Product> {
    try {
      const { data } = await api.get<Product>(`/products/${id}`);
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async logView(id: number): Promise<void> {
    try {
      await api.post(`/products/${id}/view`);
    } catch {
      /* fire-and-forget */
    }
  },
};

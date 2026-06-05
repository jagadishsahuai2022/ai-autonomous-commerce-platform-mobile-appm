import { api, unwrapError } from './api';
import type { Recommendation } from '@/types/api';

export const recommendationService = {
  async forUser(userId: number): Promise<Recommendation[]> {
    try {
      const { data } = await api.get<Recommendation[]>(`/recommendations/${userId}`);
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async feedback(productId: number, helpful: boolean): Promise<void> {
    try {
      await api.post('/feedback', { productId, helpful });
    } catch {
      /* fire-and-forget */
    }
  },
};

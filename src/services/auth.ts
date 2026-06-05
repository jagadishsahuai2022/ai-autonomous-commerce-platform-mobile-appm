import { api, unwrapError } from './api';
import type { AuthSession } from '@/types/api';

export const authService = {
  async signInEmail(input: { email: string; password: string }): Promise<AuthSession> {
    try {
      const { data } = await api.post<AuthSession>('/auth/login', input);
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async signUp(input: { name: string; email: string; password: string }): Promise<AuthSession> {
    try {
      const { data } = await api.post<AuthSession>('/auth/register', input);
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async phoneSend(phone: string): Promise<void> {
    try {
      await api.post('/auth/phone/send', { phone });
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async phoneVerify(phone: string, code: string): Promise<AuthSession> {
    try {
      const { data } = await api.post<AuthSession>('/auth/phone/verify', { phone, code });
      return data;
    } catch (e) {
      throw new Error(unwrapError(e));
    }
  },
  async signOut(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch {
      /* ignore */
    }
  },
};

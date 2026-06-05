import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { mmkvAdapter } from '@/lib/storage';
import { tokenStore } from '@/lib/tokens';
import type { AuthSession, User } from '@/types/api';
import { authService } from '@/services/auth';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  hydrated: boolean;
  setSession: (s: AuthSession) => Promise<void>;
  signOut: () => Promise<void>;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      hydrated: false,
      async setSession(s) {
        await tokenStore.set(s.accessToken, s.refreshToken);
        set({ user: s.user, isAuthenticated: true });
      },
      async signOut() {
        await authService.signOut();
        await tokenStore.clear();
        set({ user: null, isAuthenticated: false });
      },
      async hydrate() {
        const access = await tokenStore.getAccess();
        set({ hydrated: true, isAuthenticated: !!access });
      },
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => mmkvAdapter),
      partialize: (s) => ({ user: s.user }),
    },
  ),
);

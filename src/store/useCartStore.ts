import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { mmkvAdapter } from '@/lib/storage';
import type { Cart } from '@/types/api';

interface CartState {
  cache: Cart | null;
  setCache: (c: Cart | null) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      cache: null,
      setCache: (c) => set({ cache: c }),
    }),
    { name: 'cart', storage: createJSONStorage(() => mmkvAdapter) },
  ),
);

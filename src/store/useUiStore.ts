import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { mmkvAdapter } from '@/lib/storage';

export type AiMode = 'ghost' | 'hud' | 'both' | 'off';

interface UiState {
  aiMode: AiMode;
  setAiMode: (m: AiMode) => void;
  hudExpanded: boolean;
  setHudExpanded: (b: boolean) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      aiMode: 'ghost',
      setAiMode: (m) => set({ aiMode: m }),
      hudExpanded: false,
      setHudExpanded: (b) => set({ hudExpanded: b }),
    }),
    { name: 'ui', storage: createJSONStorage(() => mmkvAdapter) },
  ),
);

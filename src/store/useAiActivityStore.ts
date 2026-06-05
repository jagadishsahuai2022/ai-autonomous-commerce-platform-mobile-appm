import { create } from 'zustand';

export type AiEventLevel = 'info' | 'match' | 'warn' | 'success';

export interface AiEvent {
  id: string;
  ts: number;
  level: AiEventLevel;
  message: string;
  meta?: Record<string, unknown>;
}

export interface FloatingSuggestion {
  id: string;
  title: string;
  body: string;
  cta?: { label: string; href: string };
  expiresAt: number;
}

interface AiActivityState {
  events: AiEvent[];
  suggestion: FloatingSuggestion | null;
  push: (e: Omit<AiEvent, 'id' | 'ts'>) => void;
  setSuggestion: (s: FloatingSuggestion | null) => void;
  clear: () => void;
}

const MAX_EVENTS = 200;

export const useAiActivityStore = create<AiActivityState>((set) => ({
  events: [],
  suggestion: null,
  push: (e) =>
    set((state) => {
      const next: AiEvent = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, ts: Date.now(), ...e };
      const events = [next, ...state.events].slice(0, MAX_EVENTS);
      return { events };
    }),
  setSuggestion: (s) => set({ suggestion: s }),
  clear: () => set({ events: [], suggestion: null }),
}));

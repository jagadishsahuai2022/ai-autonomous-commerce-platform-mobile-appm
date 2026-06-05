export const colors = {
  bg: { default: '#0B0B12', soft: '#15151F', card: '#1B1B27' },
  ink: { default: '#F5F6FB', muted: '#9AA0B4', faint: '#5C6378' },
  primary: { default: '#6366F1', soft: '#8B8DF7', deep: '#4F46E5' },
  secondary: '#7C3AED',
  accent: '#06B6D4',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  border: '#262739',
} as const;

export const gradients = {
  ai: ['#6366F1', '#8B5CF6', '#06B6D4'] as const,
  success: ['#10B981', '#34D399'] as const,
  ghost: ['rgba(99,102,241,0)', 'rgba(99,102,241,0.35)', 'rgba(6,182,212,0.25)'] as const,
} as const;

export type AppColors = typeof colors;

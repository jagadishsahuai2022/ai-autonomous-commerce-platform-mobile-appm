import Constants from 'expo-constants';

interface AppExtra {
  apiUrl: string;
  wsUrl: string;
  sentryDsn: string;
  posthogKey: string;
  enableAi: boolean;
}

const extra = (Constants.expoConfig?.extra ?? {}) as Partial<AppExtra>;

export const env: AppExtra = {
  apiUrl: extra.apiUrl ?? 'http://localhost:3001',
  wsUrl: extra.wsUrl ?? 'ws://localhost:3001',
  sentryDsn: extra.sentryDsn ?? '',
  posthogKey: extra.posthogKey ?? '',
  enableAi: extra.enableAi ?? true,
};

import * as SecureStore from 'expo-secure-store';

const ACCESS = 'dc.access';
const REFRESH = 'dc.refresh';

export const tokenStore = {
  async getAccess(): Promise<string | null> {
    return SecureStore.getItemAsync(ACCESS);
  },
  async getRefresh(): Promise<string | null> {
    return SecureStore.getItemAsync(REFRESH);
  },
  async set(access: string, refresh: string): Promise<void> {
    await SecureStore.setItemAsync(ACCESS, access);
    await SecureStore.setItemAsync(REFRESH, refresh);
  },
  async clear(): Promise<void> {
    await SecureStore.deleteItemAsync(ACCESS).catch(() => undefined);
    await SecureStore.deleteItemAsync(REFRESH).catch(() => undefined);
  },
};

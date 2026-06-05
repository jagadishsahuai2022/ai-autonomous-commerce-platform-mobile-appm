import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV({ id: 'delegatecart' });

export const mmkvAdapter = {
  getItem: (key: string) => {
    const v = storage.getString(key);
    return v ?? null;
  },
  setItem: (key: string, value: string) => {
    storage.set(key, value);
  },
  removeItem: (key: string) => {
    storage.delete(key);
  },
};

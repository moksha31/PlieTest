import { createMMKV } from 'react-native-mmkv';
import type { CacheKeyType } from '@src/constants';
import { logger } from '@src/utils';

// Single instance for the whole app
export const mmkv = createMMKV();

/**
 * Redux Persist Storage Adapter (for future use)
 */
export const reduxStorage = {
  setItem: (key: string, value: string) => {
    mmkv.set(key, value);
    return Promise.resolve(true);
  },
  getItem: (key: string) => {
    const value = mmkv.getString(key);
    return Promise.resolve(value);
  },
  removeItem: (key: string) => {
    mmkv.remove(key);
    return Promise.resolve();
  },
};


/**
 * 2. Manual Utility Helpers 
 */
export const storage = {
  setData: (key: CacheKeyType, value: any) => {
    try {
      const stringValue = typeof value === 'object' ? JSON.stringify(value) : value;
      mmkv.set(key, stringValue);
    } catch (e) { logger('Storage Set Error', e); }
  },
  getData: <T>(key: CacheKeyType): T | null => {
    try {
      const res = mmkv.getString(key);
      return res ? JSON.parse(res) : null;
    } catch (e) { return null; }
  },
  delete: (key: CacheKeyType) => mmkv.remove(key),
  clearAll: () => mmkv.clearAll(),
};

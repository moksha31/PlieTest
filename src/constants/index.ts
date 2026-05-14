import { API_URL, ENV, SECRET_KEY_API, IV, API_KEY_VALUE, ACCEPT_LANGUAGE } from '@env';
import { Platform } from 'react-native';

export const CONFIG = {
  API_URL: API_URL || 'https://techeruditestaging.com/projects/plie-api/public',
  ENV: ENV || 'development',
  SECRET_KEY: SECRET_KEY_API || 'your-secret-key-16chars',
  TIMEOUT: 10000,
  IV: IV || 'your-iv-16chars',
  API_KEY: API_KEY_VALUE || 'your-api-key',
  ACCEPT_LANGUAGE: ACCEPT_LANGUAGE || 'en',
  MMKV_ENCRYPTION_KEY: 'app-secure-key-12345678',
} as const;

export const environment = {
  isDevelopment: CONFIG.ENV === 'development',
  isProduction: CONFIG.ENV === 'production',
} as const;

export enum CacheKeys {
  PROFILE_DATA = 'PROFILE_DATA',
}

export type CacheKeyType = CacheKeys;

export const PLATFORM = {
  isIOS: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',
  version: Platform.Version,
} as const;

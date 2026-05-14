import { CONFIG } from '@src/constants';

const BASE = `${CONFIG.API_URL}/api`;

export const AUTH_ENDPOINTS = {
  LOGIN: `${BASE}/login`,
} as const;

export const ACTIVITIES_ENDPOINTS = {
  LIST: `${BASE}/events-listing`,
} as const;
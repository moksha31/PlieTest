import { AxiosInstance } from 'axios';
import { CONFIG, environment } from '@src/constants';
import NetInfo from '@react-native-community/netinfo';
import { showMessage } from 'react-native-flash-message';
import { reset } from '@src/utils/routerRef';
import { Route } from '@src/navigation/routes';
import { store, RootState } from '@src/store/redux/store';

/**
 * Setup request interceptor
 */
export const setupRequestInterceptor = (instance: AxiosInstance) => {
  instance.interceptors.request.use(
    async (config) => {
      const netState = await NetInfo.fetch();
      if (!netState.isConnected) {
        showMessage({
          message: 'No Internet Connection',
          description: 'Please check your network.',
          type: 'danger',
        });
        return Promise.reject(new Error('No internet connection'));
      }

      // Add basic headers
      config.headers['Accept-Language'] = CONFIG.ACCEPT_LANGUAGE;
      
      // Auto-attach Bearer token if available in store
      const token = store.getState().session.token;
      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      if (environment.isDevelopment) {
        console.log(`🚀 ${config.method?.toUpperCase()} ${config.url}`, config.data || '');
      }

      return config;
    },
    (error) => {
      console.error('Request interceptor error:', error);
      return Promise.reject(error);
    }
  );
};

/**
 * Setup response interceptor
 */
export const setupResponseInterceptor = (instance: AxiosInstance) => {
  instance.interceptors.response.use(
    (response) => {
      if (environment.isDevelopment) {
        console.log(`✅ ${response.status} ${response.config.url}`, response.data);
      }
      return response;
    },
    async (error) => {
      const status = error.response?.status;
      const message = error.response?.data?.message || error.message;

      if (environment.isDevelopment) {
        console.error(`❌ ${status} ${error.config?.url} - ${message}`);
      }

      if (status === 401) {
        console.warn('Unauthorized - Please login again');
        showMessage({
          message: 'Session Expired',
          description: 'Please login again.',
          type: 'warning',
        });
        reset(Route.SIGN_IN);
      }

      return Promise.reject(error);
    }
  );
};

/**
 * Setup all interceptors
 */
export const setupInterceptors = (instance: AxiosInstance) => {
  setupRequestInterceptor(instance);
  setupResponseInterceptor(instance);
};
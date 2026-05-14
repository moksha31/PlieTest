import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { httpClient } from '@src/services/api/httpClient';
import { AUTH_ENDPOINTS } from '@src/services/endpoints';
import { SignInPayload } from '@src/types/api.types';
import { setSession } from '@src/store/redux/reducers/sessionReducer';
import { showLoader, hideLoader } from '@src/store/redux/reducers/overlayReducer';
import { reset } from '@src/utils/routerRef';
import { Route } from '@src/navigation/routes';
import { flashMessage } from '@src/utils';
import AppStrings from '@src/utils/Strings';

/**
 * Hook to handle sign-in logic directly calling the httpClient.
 */
export const useSignIn = () => {
  const dispatch = useDispatch();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = async (creds: SignInPayload) => {
    setIsPending(true);
    setError(null);
    dispatch(showLoader());
    
    try {
      const formData = new FormData();
      formData.append('email', creds.email);
      formData.append('password', creds.password);

      const response = await httpClient.post<any>(
        AUTH_ENDPOINTS.LOGIN,
        formData,
        {
          config: {
            headers: { 'Content-Type': 'multipart/form-data' },
          },
        }
      );

      if (!response.data.success) {
        throw new Error(response.data.message || 'Login failed');
      }

      dispatch(setSession(response.data));
      flashMessage({ message: AppStrings.loginSuccess, type: 'success' });
      reset(Route.MAIN_TABS);
    } catch (err: any) {
      const errorObj = err instanceof Error ? err : new Error(err?.message || 'Login failed');
      setError(errorObj);
      console.error('Login error:', errorObj);
      flashMessage({ 
        message: errorObj.message || 'Login failed', 
        type: 'danger' 
      });
    } finally {
      setIsPending(false);
      dispatch(hideLoader());
    }
  };

  return { mutate, isPending, error };
};

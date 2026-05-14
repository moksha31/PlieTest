import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { httpClient } from '@src/services/api/httpClient';
import { ACTIVITIES_ENDPOINTS } from '@src/services/endpoints';
import { showLoader, hideLoader } from '@src/store/redux/reducers/overlayReducer';
import { RootState } from '@src/store/redux/store';

/**
 * Hook to fetch and manage activities directly from the API.
 */
export const useActivities = () => {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.session.token);
  
  const [data, setData] = useState<any[]>([]);
  const [isPending, setIsPending] = useState(false);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchActivities = useCallback(async (isSilent = false) => {
    if (!token) return;
    
    setIsPending(true);
    setIsError(false);
    if (!isSilent) dispatch(showLoader());

    try {
      const response = await httpClient.post<any>(
        ACTIVITIES_ENDPOINTS.LIST,
        {},
        {}
      );
      setData(response.data.data.events || []);
    } catch (err: any) {
      setIsError(true);
      const errorObj = err instanceof Error ? err : new Error('Failed to fetch activities');
      setError(errorObj);
      console.error('Activities API error:', errorObj);
    } finally {
      setIsPending(false);
      dispatch(hideLoader());
    }
  }, [token, dispatch]);

  useEffect(() => {
    fetchActivities();
  }, [fetchActivities]);

  return { 
    data, 
    isPending, 
    isError, 
    error, 
    refetch: () => fetchActivities(false) 
  };
};

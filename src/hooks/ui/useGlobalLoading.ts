import { useSelector } from 'react-redux';
import { RootState } from '@src/store/redux/store';

/**
 * Returns the current global loading state from the Redux store.
 */
export const useGlobalLoading = () => {
  return useSelector((state: RootState) => state.overlay.isGlobalLoading);
};

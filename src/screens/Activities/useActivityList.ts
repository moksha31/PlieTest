import { useActivities } from '@src/hooks/api/useActivities';
import { activityListStyles } from './ActivityList.styles';
import { PALETTE } from '@src/utils';

const useActivityListVM = () => {
  const color = PALETTE.light;
  const { data: activities = [], isPending, isError, error, refetch } = useActivities();

  return {
    activities, isPending, isError, error, refetch,
    styles: activityListStyles(color), color,
  };
};

export default useActivityListVM;

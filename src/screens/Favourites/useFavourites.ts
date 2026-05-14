import { useSelector } from 'react-redux';
import { RootState } from '@src/store/redux/store';
import { favouritesStyles } from './Favourites.styles';
import { useActivities } from '@src/hooks/api/useActivities';
import { PALETTE, getEventUniqueId } from '@src/utils';

const useFavouritesVM = () => {
  const color = PALETTE.light;
  const { data: allActivities = [] } = useActivities();
  
  const favouriteIds = useSelector((state: RootState) => state.favourites.ids);
  
  const favouritedActivities = allActivities.filter(activity => 
    favouriteIds.includes(getEventUniqueId(activity))
  );

  return {
    favouritedActivities,
    styles: favouritesStyles(color),
    color,
  };
};

export default useFavouritesVM;

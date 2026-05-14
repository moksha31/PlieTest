import React from 'react';
import { View, Text, Image } from 'react-native';
import { Images } from '@src/assets';
import { PressableButton } from '@src/core';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@src/store/redux/store';
import { toggleFavourite } from '@src/store/redux/reducers/favouritesReducer';
import { getEventUniqueId } from '@src/utils';

interface ActivityCardProps {
  item: any;
  styles: any;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ item, styles }) => {
  const dispatch = useDispatch();
  const favouriteIds = useSelector((state: RootState) => state.favourites.ids);
  const uniqueId = getEventUniqueId(item);
  const isLiked = favouriteIds.includes(uniqueId);

  const handleToggleFavourite = () => {
    dispatch(toggleFavourite(uniqueId));
  };

  // Simple price formatting
  const priceDisplay = item.event_price_from === 0 
    ? 'Free' 
    : `$${item.event_price_from} - $${item.event_price_to}`;

  return (
    <View style={styles.card}>
      {/* Left Image */}
      {item.event_profile_img ? (
        <Image source={{ uri: item.event_profile_img }} style={styles.cardImage} />
      ) : (
        <View style={styles.cardImagePlaceholder}>
          <Text>Loading</Text>
        </View>
      )}

      {/* Right Content */}
      <View style={styles.cardRight}>
        {/* Top Row */}
        <View style={styles.topRow}>
          <Text numberOfLines={1} style={styles.title}>
            {item.event_name}
          </Text>
          <PressableButton>
            <Image source={Images.RIGHT_ARROW_ICON} />
          </PressableButton>
        </View>

        {/* Date + Location */}
        <View style={styles.middleRow}>
          <View>
            <Text style={styles.date}>{item.readable_from_date}</Text>
            <Text style={styles.price}>{priceDisplay}</Text>
          </View>
          <Text style={styles.location}>{item.location || 'Berlin, Germany'}</Text>
        </View>

        {/* Tags + Icons */}
        <View style={styles.bottomRow}>
          {/* Tags */}
          <View style={styles.tagRow}>
            {item.category && (
              <View style={styles.tag}>
                <Text style={styles.tagText}>{item.category}</Text>
              </View>
            )}
            {item.keywords?.map((t: string, i: number) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>{t}</Text>
              </View>
            ))}
          </View>

          {/* Icons */}
          <View style={styles.iconRow}>
            <PressableButton>
              <Image source={Images.SHARE_ICON} />
            </PressableButton>
            <PressableButton onPress={handleToggleFavourite}>
              <Image source={isLiked ? Images.LIKED_HEART_ICON : Images.HEART_ICON} />
            </PressableButton>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ActivityCard;

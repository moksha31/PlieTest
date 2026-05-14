import React from 'react';
import {
  View,
  Text,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useFavouritesVM from './useFavourites';
import ActivityCard from '@src/components/ActivityCard';
import { getEventUniqueId } from '@src/utils';

const FavouritesScreen = () => {
  const { favouritedActivities, styles } = useFavouritesVM();

  return (
   <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Favourites</Text>
        <Text style={styles.headerSub}>Events you've saved</Text>
      </View>

      {/* List */}
      <FlatList
        data={favouritedActivities}
        keyExtractor={(item) => getEventUniqueId(item)}
        renderItem={({ item }) => (
          <ActivityCard item={item} styles={styles} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={styles.emptyText}>No favourite events yet</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default FavouritesScreen;

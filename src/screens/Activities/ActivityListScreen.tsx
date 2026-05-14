import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  StatusBar,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useActivityListVM from './useActivityList';
import { Images } from '@src/assets';
import { PressableButton } from '@src/core';

const FILTERS = ['All', 'Today', 'This Week', 'Free'];

import ActivityCard from '@src/components/ActivityCard';
import { getEventUniqueId } from '@src/utils';

const ActivityListScreen = () => {
  const { activities, isPending, isError, refetch, styles } = useActivityListVM();
  const [activeFilter, setActiveFilter] = useState('All');

  if (isPending) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#21D393" />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>Failed to load events</Text>
        <TouchableOpacity style={styles.retryBtn} >
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hello Renzo!</Text>
        <Text style={styles.headerSub}>Are you ready to dance?</Text>
      </View>


      {/* List */}
      <FlatList
        data={activities}
        keyExtractor={(item) => getEventUniqueId(item)}
        renderItem={({ item }) => (
          <ActivityCard item={item} styles={styles} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isPending} onRefresh={refetch} />
        }
        ListEmptyComponent={
          <View style={styles.center}>
            <Text>No events found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default ActivityListScreen;

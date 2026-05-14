import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from './router.types';
import ActivityListScreen from '@src/screens/Activities/ActivityListScreen';
import FavouritesScreen from '@src/screens/Favourites/FavouritesScreen';
import { Image } from 'react-native';
import { Images } from '@src/assets';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TabRouter = () => {
  return (
    <Tab.Navigator
      id='tab-stack'
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#21D393',
        tabBarInactiveTintColor: '#828282',
      }}
    >
      <Tab.Screen
        name="Activities"
        component={ActivityListScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Image source={Images.EVENT_ICON} style={{ tintColor: color }} />
          ),
        }}
      />
      <Tab.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Image source={Images.LIKED_HEART_ICON} style={{ tintColor: color }} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabRouter;

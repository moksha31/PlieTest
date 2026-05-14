import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps as RNBottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { Route } from './routes';

export type MainTabParamList = {
  Activities: undefined;
  Search: undefined;
  Favourites: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  [Route.SIGN_IN]: undefined;
  [Route.MAIN_TABS]: NavigatorScreenParams<MainTabParamList>;
};

export type AppStackScreenProps<T extends keyof AppStackParamList> =
  NativeStackScreenProps<AppStackParamList, T>;

export type TabScreenProps<T extends keyof MainTabParamList> =
  CompositeScreenProps<
    RNBottomTabScreenProps<MainTabParamList, T>,
    NativeStackScreenProps<AppStackParamList>
  >;

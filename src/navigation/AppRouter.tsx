import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppStackParamList } from './router.types';
import { Route } from './routes';
import SignInScreen from '@src/screens/SignIn/SignInScreen';
import TabRouter from './TabRouter';

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppRouter = ({ initialRoute }: { initialRoute: Route }) => (
  <Stack.Navigator
    id='app-stack'
    initialRouteName={initialRoute as any}
    screenOptions={{ headerShown: false }}
  >
    <Stack.Screen name={Route.SIGN_IN} component={SignInScreen} />
    <Stack.Screen name={Route.MAIN_TABS} component={TabRouter} />
  </Stack.Navigator>
);

export default AppRouter;

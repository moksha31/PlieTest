import { useState, useEffect, useRef, useEffectEvent } from 'react';
import { Animated } from 'react-native';
import { useSelector } from 'react-redux';
import { Route } from '@src/navigation/routes';
import { RootState } from '@src/store/redux/store';

export interface InitializerResult {
  isAppReady: boolean;
  showSplash: boolean;
  splashOpacity: Animated.Value;
  initialRoute: Route;
}

export const useInitializer = (): InitializerResult => {
  const [isAppReady, setIsAppReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [initialRoute, setInitialRoute] = useState<Route>(Route.SIGN_IN);
  const splashOpacity = useRef(new Animated.Value(1)).current;

  // Read auth state from Redux (which hydrates from MMKV on init)
  const isAuthenticated = useSelector((state: RootState) => state.session.isAuthenticated);

  const runBootstrapSequence = useEffectEvent(async () => {
    // Determine initial route
    setInitialRoute(isAuthenticated ? Route.MAIN_TABS : Route.SIGN_IN);

    // Mark app as ready
    setIsAppReady(true);

    // Fade out animation
    Animated.timing(splashOpacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setShowSplash(false);
    });
  });

  useEffect(() => {
    runBootstrapSequence();
  }, []);

  return {
    isAppReady,
    showSplash,
    splashOpacity,
    initialRoute
  };
};

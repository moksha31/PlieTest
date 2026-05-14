import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { routerRef } from './src/utils/routerRef';
import AppRouter from './src/navigation/AppRouter';
import FlashMessage from 'react-native-flash-message';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useInitializer } from './src/hooks/ui/useInitializer';
import { StatusBar } from 'react-native';

import { Provider } from 'react-redux';
import { store, persistor } from './src/store/redux/store';
import { PersistGate } from 'redux-persist/integration/react';

const AppContent = () => {
  const { isAppReady, initialRoute } = useInitializer();
  if (!isAppReady) return null;

  return (
    <SafeAreaProvider>
      <NavigationContainer ref={routerRef}>
        <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
        <AppRouter initialRoute={initialRoute} />
      </NavigationContainer>
      <FlashMessage position="top" style={{ paddingTop: 30 }} />
    </SafeAreaProvider>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
};


export default App;
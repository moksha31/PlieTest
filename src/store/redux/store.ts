import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import favouritesReducer from './reducers/favouritesReducer';
import sessionReducer from './reducers/sessionReducer';
import overlayReducer from './reducers/overlayReducer';
import { reduxStorage } from '../storage';

const rootReducer = combineReducers({
  favourites: favouritesReducer,
  session: sessionReducer,
  overlay: overlayReducer,
});

const persistConfig = {
  key: 'root',
  storage: reduxStorage,
  whitelist: ['session', 'favourites'], // Persist these slices
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

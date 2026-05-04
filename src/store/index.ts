import { configureStore } from '@reduxjs/toolkit';
import productReducer from './slices/productSlice';
import orderReducer from './slices/orderSlice';
import userReducer from './slices/userSlice';
import notificationReducer from './slices/notificationSlice';
import uiReducer from './slices/uiSlice';
import configReducer from './slices/configSlice';

export const store = configureStore({
  reducer: {
    products: productReducer,
    orders: orderReducer,
    users: userReducer,
    notifications: notificationReducer,
    ui: uiReducer,
    config: configReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

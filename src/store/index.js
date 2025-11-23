import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import trainReducer from './slices/trainSlice';
import flightReducer from './slices/flightSlice';
import busReducer from './slices/busSlice';
import metroReducer from './slices/metroSlice';
import hotelReducer from './slices/hotelSlice';
import rechargeReducer from './slices/rechargeSlice';
import billPaymentReducer from './slices/billPaymentSlice';
import bookingReducer from './slices/bookingSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    train: trainReducer,
    flight: flightReducer,
    bus: busReducer,
    metro: metroReducer,
    hotel: hotelReducer,
    recharge: rechargeReducer,
    billPayment: billPaymentReducer,
    booking: bookingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['train/setSearchResults', 'flight/setSearchResults'],
      },
    }),
});

export default store;

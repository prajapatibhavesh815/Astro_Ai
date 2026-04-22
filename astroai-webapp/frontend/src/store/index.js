import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import kundliReducer from './slices/kundliSlice';
import themeReducer from './slices/themeSlice';
import horoscopeReducer from './slices/horoscopeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    kundli: kundliReducer,
    theme: themeReducer,
    horoscope: horoscopeReducer,
  }
});

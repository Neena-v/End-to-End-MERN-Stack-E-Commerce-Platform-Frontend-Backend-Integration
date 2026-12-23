import { configureStore } from '@reduxjs/toolkit';
import productReducer from './slices/productSlice2.js';
import cartReducer from './slices/cartSlice.js';
import authReducer from './slices/authSlice.js';

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    auth: authReducer,
  },
});
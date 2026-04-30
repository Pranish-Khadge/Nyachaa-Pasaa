import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slice/cartSlice";
import favouriteReducer from "./slice/favoriteSlice";
import userReducer from "./slice/userSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    favourite: favouriteReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

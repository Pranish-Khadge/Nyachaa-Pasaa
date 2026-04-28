import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "./itemTypes";

interface CartItem extends Product {
  quantity: number;
  total: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        // ✅ If item exists, increase qty and update total
        existingItem.quantity += action.payload.quantity;
        existingItem.total = existingItem.price * existingItem.quantity;
      } else {
        // ✅ If new item, push it
        state.items.push(action.payload);
      }
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter(
        (item) => Number(item.id) !== action.payload
      );
    },
    clearCart(state) {
      state.items = [];
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: string; qty: number }>
    ) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.qty;
        item.total = item.price * action.payload.qty;
      }
    },
  },
});
export const { addToCart, removeFromCart, clearCart, updateQuantity } =
  cartSlice.actions;
export default cartSlice.reducer;

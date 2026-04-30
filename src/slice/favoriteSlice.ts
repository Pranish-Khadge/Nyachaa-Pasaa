import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../itemTypes";

type FavouriteState = {
  items: Product[];
};
const initialState: FavouriteState = {
  items: [],
};

const favoutireSlice = createSlice({
  name: "favourite",
  initialState,
  reducers: {
    addToFavourite(state, action: PayloadAction<Product>) {
      console.log("data++:", action.payload);
      state.items.push(action.payload);
    },
    removeFromFavourite(state, action: PayloadAction<number>) {
      state.items = state.items.filter(
        (item) => Number(item.id) !== action.payload,
      );
    },
    clearFavourite(state) {
      state.items = [];
    },
  },
});
export const { addToFavourite, removeFromFavourite, clearFavourite } =
  favoutireSlice.actions;
export default favoutireSlice.reducer;

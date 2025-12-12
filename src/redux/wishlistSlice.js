import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { items: [] },
  reducers: {
    addWishlist: (state, action) => {
   
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (!exists) state.items.push(action.payload);
    },
    removeWishlist: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    toggleWishlist: (state, action) => {
      const id = action.payload.id ?? action.payload; 
      const exists = state.items.find((i) => i.id === id);
      if (exists) {
        state.items = state.items.filter((i) => i.id !== id);
      } else if (typeof action.payload === "object") {
        state.items.push(action.payload);
      }
    },
    clearWishlist: (state) => {
      state.items = [];
    },
  },
});

export const { addWishlist, removeWishlist, toggleWishlist, clearWishlist } =
  wishlistSlice.actions;
export default wishlistSlice.reducer;

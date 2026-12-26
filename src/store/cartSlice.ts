import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartState {
  selectedCategory: string;
  cartItems: string[];
}

const initialState: CartState = {
  selectedCategory: "pizza",
  cartItems: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },

    toggleCartItem: (state, action: PayloadAction<string>) => {
      const id = action.payload;

      if (state.cartItems.includes(id)) {
        state.cartItems = state.cartItems.filter((item) => item !== id);
      } else {
        state.cartItems.push(id);
      }
    },
  },
});

export const { setCategory, toggleCartItem } = cartSlice.actions;

export default cartSlice.reducer;

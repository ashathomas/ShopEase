import { createSlice } from '@reduxjs/toolkit';
const cartSlice = createSlice({
  name: 'cart', initialState: { items: [] },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const found = state.items.find(item => item._id === product._id);
      if (found) found.quantity += 1;
      else state.items.push({ ...product, quantity: 1 });
    },
    changeQuantity: (state, action) => {
      const item = state.items.find(p => p._id === action.payload.id);
      if (item) item.quantity = Math.max(1, Number(action.payload.quantity));
    },
    removeFromCart: (state, action) => { state.items = state.items.filter(p => p._id !== action.payload); },
    clearCart: (state) => { state.items = []; }
  }
});
export const { addToCart, changeQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

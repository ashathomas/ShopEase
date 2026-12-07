import { createSlice } from '@reduxjs/toolkit';

const savedUser = localStorage.getItem('user');
const authSlice = createSlice({
  name: 'auth',
  initialState: { user: savedUser ? JSON.parse(savedUser) : null, token: localStorage.getItem('token') || null },
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem('user', JSON.stringify(action.payload.user));
      localStorage.setItem('token', action.payload.token);
    },
    logout: (state) => {
      state.user = null; state.token = null;
      localStorage.removeItem('user'); localStorage.removeItem('token');
    },
    updateUser: (state, action) => {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
    }
  }
});
export const { setCredentials, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;

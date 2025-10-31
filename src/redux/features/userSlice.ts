import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserState {
  _id: string | null;
  username: string | null;
  email: string | null;
  phone: string | null;
  isAuthenticated: boolean;
}

const initialState: UserState = {
  _id: null,
  username: null,
  email: null,
  phone: null,
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (
      state,
      action: PayloadAction<{
        _id: string;
        username: string;
        email: string;
        phone?: string;
      }>
    ) => {
      state._id = action.payload._id;
      state.username = action.payload.username;
      state.email = action.payload.email;
      state.phone = action.payload.phone || null;
      state.isAuthenticated = true;
    },

    updateProfile: (
      state,
      action: PayloadAction<{
        fullName: string;
        email: string;
        phone?: string;
      }>
    ) => {
      state.username = action.payload.fullName;
      state.email = action.payload.email;
      state.phone = action.payload.phone || null;
    },

    logout: () => initialState,
  },
});

export const { setUser, updateProfile, logout } = userSlice.actions;
export default userSlice.reducer;

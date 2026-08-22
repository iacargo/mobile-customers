import { createSlice } from '@reduxjs/toolkit';

type AuthState = {
  name: string;
  cid: string;
  avatarUrl: string | null;
};

const initialState: AuthState = {
  name: 'John Doe',
  cid: 'CID-000000',
  avatarUrl: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: () => initialState,
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;

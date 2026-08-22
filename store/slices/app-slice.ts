import { createSlice } from '@reduxjs/toolkit';

type AppState = {
  isReady: boolean;
};

const initialState: AppState = {
  isReady: false,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setReady: (state, action: { payload: boolean }) => {
      state.isReady = action.payload;
    },
  },
});

export const { setReady } = appSlice.actions;
export default appSlice.reducer;

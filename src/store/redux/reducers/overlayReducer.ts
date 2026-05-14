import { createSlice } from '@reduxjs/toolkit';

interface OverlayState {
  isGlobalLoading: boolean;
}

const initialState: OverlayState = {
  isGlobalLoading: false,
};

export const overlaySlice = createSlice({
  name: 'overlay',
  initialState,
  reducers: {
    showLoader: (state) => {
      state.isGlobalLoading = true;
    },
    hideLoader: (state) => {
      state.isGlobalLoading = false;
    },
  },
});

export const { showLoader, hideLoader } = overlaySlice.actions;
export default overlaySlice.reducer;

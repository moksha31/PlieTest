import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FavouritesState {
  ids: string[];
}

const initialState: FavouritesState = {
  ids: [],
};

export const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((item) => item !== id);
      } else {
        state.ids.push(id);
      }
    },
  },
});

export const { toggleFavourite } = favouritesSlice.actions;

export default favouritesSlice.reducer;

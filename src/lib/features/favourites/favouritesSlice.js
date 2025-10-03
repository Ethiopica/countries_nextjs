import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favourites: [],
};

const favouritesSlice = createSlice({
  name: "favourites",
  initialState,
  reducers: {
    setFavourites(state, action) {
      state.favourites = action.payload;
    },
    addFavourite(state, action) {
      state.favourites.push(action.payload);
    },
    removeFavourite(state, action) {
      state.favourites = state.favourites.filter(
        (item) => item !== action.payload
      );
    },
  },
});

export const { setFavourites, addFavourite, removeFavourite } =
  favouritesSlice.actions;

export default favouritesSlice.reducer;

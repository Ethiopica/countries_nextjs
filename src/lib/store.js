import { configureStore } from "@reduxjs/toolkit";
import countriesReducer from "./features/countries/countriesSlice";
import favouritesReducer from "./features/favourites/favouritesSlice"; // corrected import name
import profileReducer from "./features/profile/profileSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      countries: countriesReducer,
      favourites: favouritesReducer, // added back correctly
      profile: profileReducer,
    },
  });
};

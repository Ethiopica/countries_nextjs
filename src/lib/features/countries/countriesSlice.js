"use client";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const api =
  "https://restcountries.com/v3.1/all?fields=name,flags,population,currencies,capital";

// Async thunk to fetch countries
export const fetchCountries = createAsyncThunk(
  "countries/fetchCountries",
  async () => {
    const response = await axios.get(api);
    return response.data;
  }
);

export const countriesSlice = createSlice({
  name: "countries",
  initialState: {
    countries: [],
    selectedCountry: null,
  },
  reducers: {
    setSelectedCountry: (state, action) => {
      state.selectedCountry = action.payload;
    },
    clearSelectedCountry: (state) => {
      state.selectedCountry = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCountries.fulfilled, (state, action) => {
      state.countries = action.payload;
    });
  },
});

// Export synchronous actions
export const { setSelectedCountry, clearSelectedCountry } =
  countriesSlice.actions;

// ✅ fetchCountries is already exported above as a named export

// Default export reducer
export default countriesSlice.reducer;

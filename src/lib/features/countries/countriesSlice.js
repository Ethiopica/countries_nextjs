"use client";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const api =
  "https://restcountries.com/v3.1/all?fields=name,flags,population,currencies,capital";

const initialState = {
  countries: [],
};

export const fetchCountries = createAsyncThunk(
  "countries/fetchCountries",
  async () => {
    const response = await axios.get(api);
    console.log("Response Status:", response.status);
    return response.data; // return data for Redux
  }
);

export const countriesSlice = createSlice({
  name: "countries",
  initialState,
  reducers: {}, // ✅ keep as empty object for synchronous reducers
  extraReducers: (builder) => {
    builder.addCase(fetchCountries.fulfilled, (state, action) => {
      state.countries = action.payload;
    });
  },
});

export default countriesSlice.reducer;

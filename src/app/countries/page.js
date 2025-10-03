"use client";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchCountries } from "@/lib/features/countries/countriesSlice";
import { Grid, Typography, TextField, Box } from "@mui/material";
//import CountryCard from "./CountryCard";

export default function CountriesPage() {
  const countries = useSelector((state) => state.countries.countries || []);
  const dispatch = useDispatch();
  const [query, setQuery] = useState("");

  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  const filteredCountries = countries.filter((country) => {
    const name = country.name?.common?.toLowerCase() || "";
    const region = country.region?.toLowerCase() || "";
    const capital = country.capital?.[0]?.toLowerCase() || "";
    const q = query.toLowerCase();
    return name.includes(q) || region.includes(q) || capital.includes(q);
  });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        🌍 Countries ({filteredCountries.length})
      </Typography>

      <Box sx={{ mb: 3 }}>
        <TextField
          label="Search countries..."
          variant="outlined"
          fullWidth
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </Box>

      {countries.length === 0 ? (
        <Typography variant="body1" color="textSecondary">
          Loading countries...
        </Typography>
      ) : (
        <Grid container spacing={2}>
          {filteredCountries.map((country, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <CountryCard country={country} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

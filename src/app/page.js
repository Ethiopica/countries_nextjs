"use client";

import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation"; // ✅ Next.js router for client-side navigation
import { fetchCountries } from "../lib/features/countries/countriesSlice";
import { fetchWeather } from "../lib/weatherApi";
import { supabase } from "../lib/supabaseClient";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

// helpers
const getCurrencies = (country) => {
  if (!country.currencies) return "N/A";
  return Object.values(country.currencies)
    .map((currency) => `${currency.name} (${currency.symbol})`)
    .join(", ");
};

const getCapital = (country) => country.capital?.[0] || "N/A";

const Countries = () => {
  const router = useRouter();
  const countries = useSelector((state) => state.countries.countries || []);
  const dispatch = useDispatch();
  const [query, setQuery] = useState("");
  const [weatherData, setWeatherData] = useState({});
  const [favourites, setFavourites] = useState([]);
  const [user, setUser] = useState(null);

  // fetch current user
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user || null);
    });
  }, []);

  // fetch countries
  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  // fetch user favourites
  useEffect(() => {
    if (!user) return;

    const fetchFavourites = async () => {
      const { data, error } = await supabase
        .from("favourites")
        .select("country_name")
        .eq("user_id", user.id);

      if (error) console.error("Failed to fetch favourites:", error);
      else setFavourites(data.map((f) => f.country_name));
    };

    fetchFavourites();
  }, [user]);

  const handleFetchWeather = async (capital) => {
    if (!capital || capital === "N/A") return;
    if (weatherData[capital]) return; // cached

    const data = await fetchWeather(capital);
    if (data) setWeatherData((prev) => ({ ...prev, [capital]: data }));
  };

  const toggleFavourite = async (country) => {
    if (!user) {
      alert("You must be logged in to favourite a country.");
      return;
    }

    const countryName = country.name.common;

    try {
      if (favourites.includes(countryName)) {
        const { error } = await supabase
          .from("favourites")
          .delete()
          .eq("user_id", user.id)
          .eq("country_name", countryName);
        if (error) throw error;
        setFavourites(favourites.filter((name) => name !== countryName));
      } else {
        const { error } = await supabase.from("favourites").insert({
          user_id: user.id,
          country_name: countryName,
          country_data: country,
        });
        if (error) throw error;
        setFavourites([...favourites, countryName]);
      }
    } catch (err) {
      console.error("Favourite toggle failed:", err.message);
    }
  };

  const filteredCountries = countries.filter((country) => {
    const name = country.name?.common?.toLowerCase() || "";
    const capital = country.capital?.[0]?.toLowerCase() || "";
    const region = country.region?.toLowerCase() || "";
    const q = query.toLowerCase();
    return name.includes(q) || capital.includes(q) || region.includes(q);
  });

  const sortedCountries = [...filteredCountries].sort((a, b) =>
    a.name.common.localeCompare(b.name.common)
  );

  // Navigate to country card page
  const goToCountryPage = (country) => {
    const slug = country.name.common.replace(/\s+/g, "-").toLowerCase();
    router.push(`/countries/${slug}`);
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
        🌍 Countries ({sortedCountries.length})
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 4 }}>
        <TextField
          label="Search countries..."
          variant="outlined"
          fullWidth
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ maxWidth: "600px", backgroundColor: "background.paper", mb: 2 }}
        />
      </Box>

      {countries.length === 0 ? (
        <Typography variant="body1" color="text.secondary">
          Loading countries...
        </Typography>
      ) : (
        <Grid container spacing={2}>
          {sortedCountries.map((country) => {
            const capital = getCapital(country);
            const weather = weatherData[capital];
            const isFavourite = favourites.includes(country.name.common);

            return (
              <Grid item xs={3} key={country.cca3}>
                <Card
                  sx={{
                    width: "250px",
                    height: "400px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    padding: 2,
                    boxSizing: "border-box",
                    position: "relative",
                    cursor: "pointer", // indicate click
                  }}
                  onClick={() => goToCountryPage(country)}
                >
                  <IconButton
                    sx={{ position: "absolute", top: 8, right: 8 }}
                    onClick={(e) => {
                      e.stopPropagation(); // prevent card click
                      toggleFavourite(country);
                    }}
                  >
                    {isFavourite ? (
                      <FavoriteIcon color="error" />
                    ) : (
                      <FavoriteBorderIcon />
                    )}
                  </IconButton>

                  <img
                    src={country.flags?.png || ""}
                    alt={`${country.name.common} flag`}
                    style={{
                      width: "100px",
                      height: "60px",
                      marginBottom: "12px",
                      borderRadius: "4px",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                    }}
                  />
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      textAlign: "center",
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                    }}
                  >
                    <Typography variant="h6" gutterBottom noWrap>
                      {country.name.common}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" mb={1}>
                      Capital: {capital}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" mb={1}>
                      Population: {country.population.toLocaleString()}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" mb={1}>
                      Currency: {getCurrencies(country)}
                    </Typography>

                    {weather ? (
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        🌡 {weather.main.temp}°C,{" "}
                        {weather.weather[0].description}
                      </Typography>
                    ) : (
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={(e) => {
                          e.stopPropagation(); // prevent card click
                          handleFetchWeather(capital);
                        }}
                      >
                        Show Weather
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
};

export default Countries;

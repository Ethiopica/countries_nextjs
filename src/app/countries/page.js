"use client";
import { useDispatch, useSelector } from "react-redux";

import { fetchCountries } from "@/lib/features/countries/countriesSlice";
import {
  Card,
  CardActionArea,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Countries = () => {
  const countries = useSelector((state) => state.countries.countries);
  const dispatch = useDispatch();
  const router = useRouter();

  console.log("encodeURLComponent: ", encodeURIComponent("United States"));

  const handleCountryClick = (countryName) => {
    console.log("Clicked country:", countryName);
    if (!countryName) {
      console.log("No country name provided");
      return;
    }
    const slug = countryName.toLowerCase().replace(/\s+/g, "-");
    const url = `/countries/${encodeURIComponent(slug)}`;
    console.log("Navigating to:", url);
    router.push(url);
  };

  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  console.log("Countries: ", countries);

  if (countries.length === 0) {
    return <div>Loading...</div>;
  }

  const getCurrencies = (country) => {
    if (!country.currencies) return "N/A";
    return Object.values(country.currencies)
      .map((currency) => `${currency.name} (${currency.symbol})`)
      .join(", ");
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        {countries.map((country) => (
          <Grid item key={country.alpha3Code || country.name || Math.random()}>
            <Card
              sx={{ width: "200px", height: "200px" }}
            >
              <CardActionArea
                onClick={() => handleCountryClick(country?.name)}
              >
                <CardContent>
                  <Image
                    width={100}
                    height={100}
                    style={{ objectFit: "cover" }}
                    src={country.flags?.svg}
                    alt={`Flag of ${country.name || 'Unknown Country'}`}
                  />
                  <Typography variant="h6">{country.name || 'Unknown'}</Typography>
                  <Typography variant="body1">{country.population?.toLocaleString() || 'N/A'}</Typography>
                  <Typography variant="body1">
                    {country && getCurrencies(country)}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default Countries;

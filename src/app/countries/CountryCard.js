"use client";

import { Card, CardContent, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

export default function CountryCard({ country, weather }) {
  const router = useRouter();

  const handleClick = () => {
    // Convert country name to slug-friendly format
    const slug = encodeURIComponent(country.name.common.replace(/\s+/g, "-"));
    router.push(`/countries/${slug}`);
  };

  return (
    <Card
      sx={{ borderRadius: 2, boxShadow: 3, p: 2, cursor: "pointer" }}
      onClick={handleClick}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {country.name.common}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Population: {country.population?.toLocaleString()}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Region: {country.region}
        </Typography>

        {weather && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            🌡 {Math.round(weather.main.temp)}°C,{" "}
            {weather.weather[0].description}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

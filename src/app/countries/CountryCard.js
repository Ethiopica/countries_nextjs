"use client";

import { Card, CardContent, Typography } from "@mui/material";

export default function CountryCard({ country }) {
  return (
    <Card sx={{ borderRadius: 2, boxShadow: 3, p: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {country.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Population: {country.population?.toLocaleString()}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Region: {country.region}
        </Typography>
      </CardContent>
    </Card>
  );
}

"use client";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CircularProgress,
  Grid,
  Typography,
  IconButton,
  Tooltip,
} from "@mui/material";
import { Favorite } from "@mui/icons-material";
import Image from "next/image";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFavourites, removeFavourite } from "../../lib/features/favourites/favouritesSlice";
import { useAuth } from "../context/AuthContext";

const FavouritesPage = () => {
  const { user, loading: authLoading } = useAuth();
  const dispatch = useDispatch();
  const favourites = useSelector((state) => state.favourites.favourites);
  const loading = useSelector((state) => state.favourites.loading);

  console.log("Favourites: ", favourites);

  useEffect(() => {
    if (user) {
      dispatch(fetchFavourites());
    }
  }, [user, dispatch]);

  const handleRemoveFavourite = (countryName) => {
    dispatch(removeFavourite(countryName));
  };

  if (authLoading || loading) {
    return <CircularProgress />;
  }

  // if we have user logged in show 'Favourites page is here'
  // if we dont have user logged in show 'Please login to see your favourites'
  if (!user) {
    return <div>Please login to see your favourites</div>;
  }

  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", p: 3 }}>
      {favourites.length === 0 ? (
        <Typography variant="h4">No favourites found</Typography>
      ) : (
        <Grid container spacing={2}>
          {favourites.map((favourite) => {
            const country = favourite.country_data;
            return (
              <Grid item xs={12} sm={6} md={4} lg={3} key={favourite.id}>
                <Card sx={{ position: "relative" }}>
                  <Tooltip title="Remove from favourites">
                    <IconButton
                      sx={{ 
                        position: "absolute", 
                        top: 8, 
                        right: 8, 
                        zIndex: 1,
                        backgroundColor: "rgba(255,255,255,0.8)",
                        "&:hover": {
                          backgroundColor: "rgba(255,255,255,0.9)",
                        }
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveFavourite(favourite.country_name);
                      }}
                      disabled={loading}
                    >
                      <Favorite color="error" />
                    </IconButton>
                  </Tooltip>
                  <CardActionArea>
                    <CardContent>
                      <Image
                        width={100}
                        height={60}
                        style={{ objectFit: "cover", borderRadius: "4px" }}
                        src={country?.flags?.svg}
                        alt={country?.name?.common}
                      />
                      <Typography variant="h6" sx={{ mt: 1 }}>
                        {country?.name?.common}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
};

export default FavouritesPage;

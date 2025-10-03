"use client";

import { useAuth } from "@/app/context/AuthContext";
import { AppBar, Toolbar, Button, Box, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const Navigation = ({ children }) => {
  const { user, signout } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // mark component as mounted
  }, []);

  // Wait until mounted to prevent hydration mismatch
  if (!mounted) return null;

  // If no user, show a message
  if (!user) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h6">
          You must be logged in to view this content.
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <AppBar position="static" color="primary" sx={{ mb: 3 }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">Countries</Typography>

          <Box>
            {/* Profile button */}
            <Button color="inherit" onClick={() => router.push("/profile")}>
              Profile
            </Button>

            {/* Sign out button */}
            <Button color="inherit" onClick={signout}>
              Sign Out
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Render protected children */}
      {children}
    </>
  );
};

export default Navigation;





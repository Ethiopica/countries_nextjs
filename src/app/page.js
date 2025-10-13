"use client";

import { Button, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "./context/AuthContext";

export default function Home() {
  const router = useRouter();
  const { user, signout } = useAuth();

  // Redirect logged-in users to countries
  useEffect(() => {
    if (user) {
      router.replace("/countries");
    }
  }, [user, router]);

  const handleLogout = async () => {
    await signout();
    router.push("/login");
  };
  // Render landing only when not logged in
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff",
      }}
    >
      <img
        src="/images/world.avif"
        alt="Background"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          marginTop: 48,
        }}
      >
        <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 16 }}>
          Welcome to Countries App
        </h1>
        <p
          style={{
            fontSize: 18,
            opacity: 0.9,
            maxWidth: 640,
            margin: "0 auto",
          }}
        >
          Explore countries, save your favourites, and shows important
          information. For more Features of the App login and explore.
        </p>
        <div style={{ marginTop: 24 }}>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="contained"
              color="primary"
              onClick={() => router.push("/countries")}
            >
              Countries
            </Button>
            {user && (
              <Button
                variant="contained"
                color="primary"
                onClick={() => router.push("/favourites")}
              >
                Favourites
              </Button>
            )}
            {user && (
              <Button
                variant="outlined"
                color="inherit"
                onClick={() => router.push("/profile")}
              >
                Profile
              </Button>
            )}
            {user ? (
              <Button variant="outlined" color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            ) : (
              <Button
                variant="outlined"
                color="inherit"
                onClick={() => router.push("/login")}
              >
                Login
              </Button>
            )}
          </Stack>
        </div>
      </div>
    </div>
  );
}

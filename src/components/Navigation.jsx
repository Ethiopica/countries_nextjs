"use client";

import { usePathname, useRouter } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const { useAuth } = require("@/app/context/AuthContext");
const { AppBar, Toolbar, Button } = require("@mui/material");

const Navigation = ({ children }) => {
  const { user, signout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    try {
      await signout();
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Hide header navigation on the landing (home) page
  if (pathname === "/") {
    return children || null;
  }

  return (
    <div>
      <AppBar position="static" color="gradient" sx={{ mb: 3 }}>
        <Toolbar sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          <Button color="inherit" onClick={() => router.push("/countries")}>
            Countries
          </Button>
          <Button color="inherit" onClick={() => router.push("/example")}>
            Example
          </Button>
          <Button color="inherit" onClick={() => router.push("/protected")}>
            Protected
          </Button>
          {user && (
            <Button color="inherit" onClick={() => router.push("/favourites")}>
              Favourites
            </Button>
          )}
          {user && (
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          )}
          {user && (
            <Button color="inherit" onClick={() => router.push("/profile")}>
              Profile
            </Button>
          )}
          {!user && (
            <Button color="inherit" onClick={() => router.push("/login")}>
              Login
            </Button>
          )}
          <ThemeToggle />
        </Toolbar>
      </AppBar>
      {children}
    </div>
  );
};

export default Navigation;





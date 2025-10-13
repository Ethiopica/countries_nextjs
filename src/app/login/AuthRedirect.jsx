"use client"; 

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export const AuthRedirect = () => {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push("/countries"); // redirect logged-in users to countries page
    }
  }, [user, router]);

  return null; // no UI, just redirect
};

export default AuthRedirect;
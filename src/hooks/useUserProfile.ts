import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";

export function useUserProfile() {
  const { isLoaded, isSignedIn, user } = useUser();
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!isLoaded || !isSignedIn) return;

      setLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/profile", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${await res.text()}`);
        }

        const data = await res.json();
        setUserProfile(data.User);
      } catch (err: any) {
        console.error("Profile fetch error:", err);
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isLoaded, isSignedIn]);

  return {
    isLoaded,
    isSignedIn,
    user, // from Clerk
    userProfile, // from DB
    loading,
    error,
  };
}

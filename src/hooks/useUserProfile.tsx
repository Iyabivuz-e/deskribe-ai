"use client"

import { useState, useEffect, useCallback } from "react";
import { useUser } from "@clerk/nextjs";

export function useUserProfile() {
  const { isLoaded, isSignedIn, user } = useUser();
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  // Handle hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  // ✅ Make fetchProfile a reusable function with better error handling
  const fetchProfile = useCallback(async () => {
    if (!mounted || !isLoaded || !isSignedIn) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/profile", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        // Add cache busting to ensure fresh data
        cache: 'no-store'
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`HTTP ${res.status}: ${errorText}`);
      }

      const data = await res.json();

      // Better data validation
      if (data && data.user) {
        setUserProfile(data.user);
      } else {
        setError('Invalid data structure received from server');
      }
    } catch (err: any) {
      console.error('Error fetching profile:', err);
      setError(err.message || "Unknown error");
      setUserProfile(null);
    } finally {
      setLoading(false);
    }
  }, [mounted, isLoaded, isSignedIn]);

  // ✅ Auto-fetch on mount/login
  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // ✅ Optional: Auto-refresh when window gets focus
  useEffect(() => {
    const handleFocus = () => {
      if (isLoaded && isSignedIn && !loading) {
        fetchProfile();
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [fetchProfile, isLoaded, isSignedIn, loading]);

  // ✅ Function to update profile data locally (optimistic updates)
  const updateProfileOptimistically = useCallback((updates: Partial<any>) => {
    setUserProfile((prev: any) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      return updated;
    });
  }, []);

  // ✅ Return everything needed
  return {
    isLoaded: mounted && isLoaded,
    isSignedIn: mounted && isSignedIn,
    user: mounted ? user : null, // from Clerk
    userProfile: mounted ? userProfile : null, // from DB
    loading,
    error,
    refetch: fetchProfile, // manual refresh
    updateProfileOptimistically, // for immediate UI updates
  };
}
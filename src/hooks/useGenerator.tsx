"use client"
import { useState, useCallback } from 'react';
import {toast} from "sonner"

// useGeneration.ts
export const useGeneration = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const generateDescription = useCallback(async (description: string, industry: string) => {
      console.log("generateDescription CALLED with:", description, industry);
    if (!description.trim()) {
      toast.error('Please enter a work description');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
        console.log("Sending request to /api/generate...");

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: description.trim(),
          industry: industry || 'General',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 403 && data.needsUpgrade) {
          return { success: false, needsUpgrade: true, error: data.error };
        }
        throw new Error(data.error || `Server error: ${response.status}`);
      }

      return {
        success: true,
        data: {
          description: data.description,
          remaining: data.remaining,
        },
      };

    } catch (error) {
      const errorMessage = error instanceof Error
        ? error.message
        : 'Failed to generate description';

      setError(errorMessage);
      return { success: false, error: errorMessage };

    } finally {
      setIsGenerating(false);
    }
  }, []);

  return {
    generateDescription,
    isGenerating,
    error,
    setError,
  };
};

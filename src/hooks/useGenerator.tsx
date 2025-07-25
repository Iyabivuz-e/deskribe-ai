// hooks/useGenerate.ts
'use client';

import { useState } from 'react';
import { toast } from 'sonner';

export interface GeneratedOutput {
  original: string;
  generated: string;
  remaining: number;
}

export const useGenerate = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState<GeneratedOutput | null>(null);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const MAX_RETRIES = 2;

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard! 📋');
    } catch {
      toast.error('Failed to copy');
    }
  };

  const handleGenerateWithRetry = async (
    description: string,
    industry: string,
    retryCount = 0
  ) => {
    if (!description.trim()) {
      toast.error('Please enter a work description');
      return;
    }

    setIsGenerating(true);
    if (retryCount === 0) setError(null);

    try {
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
        if (response.status === 401) {
          toast.error('Please sign in to continue');
          return;
        }

        if (response.status === 403 && data.needsUpgrade) {
          toast.error('Free limit reached! Upgrade for unlimited generations');
          setShowUpgradeModal(true);
          return;
        }

        if (response.status >= 500 && retryCount < MAX_RETRIES) {
          toast.info(`Server error, retrying... (${retryCount + 1}/${MAX_RETRIES})`);
          setTimeout(() => {
            handleGenerateWithRetry(description, industry, retryCount + 1);
          }, 1000 * (retryCount + 1));
          return;
        }

        throw new Error(data.error || `Server error: ${response.status}`);
      }

      setGeneratedOutput({
        original: description,
        generated: data.description,
        remaining: data.remaining,
      });

      setHasGenerated(true);
      toast.success('Professional description generated! ✨');
    } catch (err) {
      console.error('Generation error:', err);

      if (retryCount < MAX_RETRIES && err instanceof TypeError) {
        toast.info(`Network error, retrying... (${retryCount + 1}/${MAX_RETRIES})`);
        setTimeout(() => {
          handleGenerateWithRetry(description, industry, retryCount + 1);
        }, 1000 * (retryCount + 1));
        return;
      }

      const errorMessage = err instanceof Error
        ? err.message
        : 'Failed to generate description. Please try again.';

      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerate = async (description: string, industry: string) => {
    await handleGenerateWithRetry(description, industry);
  };

  const handleRegenerate = async () => {
    if (generatedOutput) {
      await handleGenerateWithRetry(generatedOutput.original, 'General');
    }
  };

  return {
    isGenerating,
    generatedOutput,
    hasGenerated,
    error,
    showUpgradeModal,
    setShowUpgradeModal,
    handleGenerate,
    handleRegenerate,
    copyToClipboard,
  };
};

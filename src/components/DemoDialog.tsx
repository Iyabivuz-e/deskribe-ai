"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import GeneratorForm from "@/components/GeneratorForm";
import OutputCard from "@/components/OutputCard";
import { X, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useGenerate } from "@/hooks/useGenerator";

interface DemoDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

interface GeneratedOutput {
  original: string;
  generated: string;
  remaining: number;
}

const DemoDialog = ({
  open = false,
  onOpenChange = () => { },
}: DemoDialogProps) => {
  // const [isGenerating, setIsGenerating] = useState(false);
  // const [generatedOutput, setGeneratedOutput] = useState<GeneratedOutput | null>(null);
  // const [hasGenerated, setHasGenerated] = useState(false);
  const [mounted, setMounted] = useState(false);
  // const [error, setError] = useState<string | null>(null);
  // const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const router = useRouter();
  const {
    isGenerating,
    generatedOutput,
    hasGenerated,
    error,
    showUpgradeModal,
    setShowUpgradeModal,
    handleGenerate,
    handleRegenerate,
    copyToClipboard,
  } = useGenerate();

  useEffect(() => {
    setMounted(true);
  }, []);

  // const handleGenerateWithRetry = async (
  //   description: string,
  //   industry: string,
  //   retryCount = 0
  // ) => {
  //   const MAX_RETRIES = 2;

  //   if (!description.trim()) {
  //     toast.error('Please enter a work description');
  //     return;
  //   }

  //   setIsGenerating(true);
  //   if (retryCount === 0) setError(null);

  //   try {
  //     const response = await fetch('/api/generate', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify({
  //         input: description.trim(),
  //         industry: industry || 'General',
  //       }),
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       if (response.status === 401) {
  //         toast.error('Please sign in to continue');
  //         return;
  //       }

  //       if (response.status === 403 && data.needsUpgrade) {
  //         toast.error('Free limit reached! Upgrade for unlimited generations');
  //         setShowUpgradeModal(true);
  //         return;
  //       }

  //       if (response.status >= 500 && retryCount < MAX_RETRIES) {
  //         toast.info(`Server error, retrying... (${retryCount + 1}/${MAX_RETRIES})`);
  //         setTimeout(() => {
  //           handleGenerateWithRetry(description, industry, retryCount + 1);
  //         }, 1000 * (retryCount + 1));
  //         return;
  //       }

  //       throw new Error(data.error || `Server error: ${response.status}`);
  //     }

  //     // Set the generated output with the API response
  //     setGeneratedOutput({
  //       original: description,
  //       generated: data.description,
  //       remaining: data.remaining,
  //     });

  //     setHasGenerated(true);
  //     toast.success('Professional description generated! ✨');

  //   } catch (error) {
  //     console.error('Generation error:', error);

  //     if (retryCount < MAX_RETRIES && error instanceof TypeError) {
  //       toast.info(`Network error, retrying... (${retryCount + 1}/${MAX_RETRIES})`);
  //       setTimeout(() => {
  //         handleGenerateWithRetry(description, industry, retryCount + 1);
  //       }, 1000 * (retryCount + 1));
  //       return;
  //     }

  //     const errorMessage = error instanceof Error
  //       ? error.message
  //       : 'Failed to generate description. Please try again.';

  //     setError(errorMessage);
  //     toast.error(errorMessage);
  //   } finally {
  //     setIsGenerating(false);
  //   }
  // };

  // const handleGenerate = async (description: string, industry: string) => {
  //   await handleGenerateWithRetry(description, industry);
  // };

  // const handleRegenerate = async () => {
  //   if (generatedOutput) {
  //     await handleGenerateWithRetry(generatedOutput.original, 'General');
  //   }
  // };

  // const copyToClipboard = async (text: string) => {
  //   try {
  //     await navigator.clipboard.writeText(text);
  //     toast.success('Copied to clipboard! 📋');
  //   } catch (err) {
  //     toast.error('Failed to copy');
  //   }
  // };

  const handleSignUp = () => {
    onOpenChange(false);
    router.push("/signup");
  };

  if (!mounted) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[95vh] overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 border border-border/50 shadow-2xl backdrop-blur-xl">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-tr from-blue-500/10 to-primary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <DialogHeader className="relative z-10 pb-6 border-b border-border/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div>
                <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Try Deskribe AI Demo
                </DialogTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Experience the power of AI-driven invoice generation
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="relative z-20 hover:bg-muted/50 rounded-xl"
              onClick={() => onOpenChange(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className="relative z-10 space-y-8 py-6 overflow-y-auto max-h-[calc(95vh-200px)]">
          <GeneratorForm onGenerate={handleGenerate} isLoading={isGenerating} />

          {/* Error Display */}
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-destructive">
              {error}
            </div>
          )}

          {/* Generated Output */}
          {hasGenerated && generatedOutput && (
            <div className="animate-in slide-in-from-bottom-4 duration-500">
              <OutputCard
                generatedText={generatedOutput.generated}
                onRegenerate={handleRegenerate}
                onCopy={copyToClipboard}
              />
            </div>
          )}

          {/* CTA Section */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl blur-xl"></div>
            <div className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-2xl p-8 text-center">
              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
                  ✨ This is just a demo
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Ready for the Full Experience?
                </h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Sign up to save your work, get unlimited generations, and access advanced features.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button
                    size="lg"
                    className="group relative px-8 py-4 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    onClick={handleSignUp}
                  >
                    <span className="relative z-10">Start Free Trial</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-primary/30 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 py-4 border-2 border-border hover:border-primary/50 rounded-xl font-semibold transition-all duration-300 hover:bg-primary/5"
                    onClick={() => onOpenChange(false)}
                  >
                    Maybe Later
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DemoDialog;
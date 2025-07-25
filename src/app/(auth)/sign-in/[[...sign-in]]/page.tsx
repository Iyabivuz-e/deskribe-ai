"use client";

import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ThemeSwitcher } from "@/components/theme-switcher";

// Loading Skeleton Component
const LoadingSkeleton = () => (
  <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center">
    <div className="flex flex-col items-center space-y-4">
      <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      <div className="text-sm text-muted-foreground animate-pulse">Loading...</div>
    </div>
  </div>
);

// Animated Background Component
const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden">
    {/* Gradient Orbs */}
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/20 to-primary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
  </div>
);

export default function SignInPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNavigation = async () => {
    setIsLoading(true);
    // Simulate loading time for smooth transition
    await new Promise(resolve => setTimeout(resolve, 800));
    window.location.href = "/";
  };

  if (!mounted) return <LoadingSkeleton />;

  return (
    <>
      {isLoading && <LoadingSkeleton />}
      
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
        <AnimatedBackground />
        
        {/* Noise Texture Overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        ></div>

        {/* Navigation */}
        <nav className="relative z-20 flex justify-between items-center px-6 py-2 md:p-8">
          <button
            onClick={handleNavigation}
            className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-all duration-300 group"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-2 group-hover:-translate-x-1 transition-transform duration-300"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            Back to Home
          </button>
          <ThemeSwitcher />
        </nav>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col justify-center items-center min-h-[calc(100vh-120px)] px-2 -py-8">
          {/* Header */}
          <div className="text-center pb-4">
            <h1 className="text-2xl md:text-3xl font-semibold">
              <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                Welcome Back
              </span>
            </h1>
            <p className="text-muted-foreground max-w-md mb-4 mx-auto">
              Sign in to continue transforming your work descriptions into professional invoices
            </p>
          </div>

          {/* Sign In Card */}
          <div className="w-full max-w-md">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-3xl blur-xl"></div>
              <div className="relative bg-card/50 backdrop-blur-xl border border-border/50 rounded-3xl p-8 shadow-2xl">
                <SignIn
                  appearance={{
                    variables: {
                      colorPrimary: "hsl(var(--primary))",
                      colorBackground: "hsl(var(--card))",
                      colorText: "hsl(var(--foreground))",
                      colorTextSecondary: "hsl(var(--muted-foreground))",
                      colorTextOnPrimaryBackground: "hsl(var(--primary-foreground))",
                      borderRadius: "0.75rem",
                      fontFamily: "inherit",
                    },
                    elements: {
                      rootBox: "w-full",
                      card: "bg-transparent border-0 shadow-none w-full",
                      headerTitle: "text-2xl font-bold text-foreground mb-2",
                      headerSubtitle: "text-muted-foreground mb-6",
                      socialButtonsBlockButton:
                        "border border-border/50 bg-muted/50 backdrop-blur-sm text-foreground hover:bg-muted/70 hover:border-primary/30 transition-all duration-300 rounded-xl font-medium",
                      dividerLine: "bg-border/50",
                      dividerText: "text-muted-foreground bg-card/50 px-4",
                      formFieldLabel: "text-foreground font-medium mb-2",
                      formFieldInput:
                        "border border-border/50 bg-background/50 backdrop-blur-sm text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary/50 rounded-xl transition-all duration-300 hover:border-primary/30",
                      formButtonPrimary:
                        "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:from-primary/90 hover:to-primary font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]",
                      footerActionText: "text-muted-foreground",
                      footerActionLink:
                        "text-primary hover:text-primary/80 underline underline-offset-4 font-medium transition-colors duration-300",
                      footer: "hidden",
                      identityPreview: "bg-muted/50 backdrop-blur-sm border border-border/50 rounded-xl",
                      identityPreviewText: "text-foreground",
                      identityPreviewEditButton: "text-primary hover:text-primary/80 transition-colors duration-300",
                    },
                  }}
                  routing="path"
                  path="/sign-in"
                  afterSignInUrl="/dashboard"
                  signUpUrl="/sign-up"
                />
              </div>
            </div>

            {/* Sign Up Link */}
            <div className="text-center text-sm text-muted-foreground mt-6">
              Don't have an account?{" "}
              <Link
                href="/sign-up"
                className="text-primary underline underline-offset-4 hover:text-primary/80 font-medium transition-colors duration-300"
              >
                Sign up
              </Link>
            </div>
          </div>

          {/* Features Preview
          <div className="mt-12 text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-4">
              ✨ Powered by GPT-4
            </div>
            <div className="grid grid-cols-3 gap-6 text-sm">
              <div className="text-center">
                <div className="text-lg font-bold text-primary">50K+</div>
                <div className="text-muted-foreground">Invoices Generated</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-primary">98%</div>
                <div className="text-muted-foreground">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-primary">5min</div>
                <div className="text-muted-foreground">Time Saved</div>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </>
  );
}
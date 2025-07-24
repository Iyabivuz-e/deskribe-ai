"use client";

import { SignIn } from "@clerk/nextjs";
import Link from "next/link";

export default function Page() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-background p-4">
      {/* Go Back Home Button (top-left) */}
      <div className="absolute top-4 left-4">
        <Link
          href="/"
          className="flex items-center text-sm text-muted-foreground hover:text-foreground transition"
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
            className="mr-1"
          >
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          Back to Home
        </Link>
      </div>

      {/* Sign In Card */}
      <div className="w-full max-w-md space-y-6">
        <SignIn
          appearance={{
            variables: {
              colorPrimary: "hsl(222.2, 47.4%, 11.2%)",
              colorBackground: "hsl(0, 0%, 100%)",
              colorText: "hsl(222.2, 47.4%, 11.2%)",
              colorTextSecondary: "hsl(215.4, 16.3%, 46.9%)",
              colorTextOnPrimaryBackground: "hsl(210, 40%, 98%)",
            },
            elements: {
              rootBox: "w-full",
              card: "shadow-xl border border-border bg-background w-full",
              headerTitle: "text-2xl font-bold text-foreground",
              headerSubtitle: "text-muted-foreground",
              socialButtonsBlockButton:
                "border border-input bg-muted text-foreground hover:bg-muted/70 transition",
              dividerLine: "bg-border",
              dividerText: "text-muted-foreground",
              formFieldLabel: "text-foreground",
              formFieldInput:
                "border border-input bg-background text-foreground focus:ring-2 focus:ring-primary",
              formButtonPrimary:
                "bg-primary text-primary-foreground hover:bg-primary/90 transition",
              footerActionText: "text-muted-foreground",
              footerActionLink:
                "text-primary hover:text-primary/80 underline underline-offset-4",
              footer: "hidden",
            },
          }}
          routing="path"
          path="/sign-in"
          afterSignInUrl="/"
          signUpUrl="/sign-up"
        />

        {/* Don't have an account section */}
        <div className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link
            href="/sign-up"
            className="text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
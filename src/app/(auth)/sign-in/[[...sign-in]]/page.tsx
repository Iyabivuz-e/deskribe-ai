"use client";

import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex justify-center items-center h-screen bg-background">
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
            card: "shadow-xl border border-border bg-background w-full max-w-md",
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
            footer: "hidden", // Hides the "Powered by Clerk" footer
          },
        }}
        routing="path"
        path="/sign-in"
        afterSignInUrl="/"
        signUpUrl="/sign-up"
      />
    </div>
  );
}
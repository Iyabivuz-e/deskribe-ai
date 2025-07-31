"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeSwitcher } from "@/components/theme-switcher";
import DemoDialog from "@/components/DemoDialog";
import { useRouter } from "next/navigation";
import { AnimatedBackground, FeatureCard, LoadingSkeleton } from "@/lib/animations/Animations";
import GlobalNavbar from "@/components/GlobalNavbar";
import { useUserProfile } from "@/hooks/useUserProfile";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
// import { useUserProfile } from "@/hooks/useUserProfile";

export const dynamic = 'force-dynamic'

export default function Home() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { user } = useUserProfile();



  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNavigation = async (path: string) => {
    setIsLoading(true);
    // Simulate loading time for smooth transition
    await new Promise(resolve => setTimeout(resolve, 800));
    router.push(path);
  };

  if (!mounted) return null;

  return (
    <>
      {isLoading && <LoadingSkeleton />}

      <main className="min-h-screen relative overflow-visible bg-gradient-to-br from-background via-background to-muted/20">
        <AnimatedBackground />

        {/* Noise Texture Overlay */}
        {/* <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E')] dark:opacity-[0.02]"></div> */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        ></div>

        {/* Navigation */}
        <GlobalNavbar/>

        <div className="relative z-10  max-w-7xl mx-auto px-6 md:px-8">
          {/* Hero Section */}
          <section className="text-center space-y-8 py-20 md:py-20">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-8">
                ✨ AI-Powered • Save 5+ Hours/Month
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                  Transform Work
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary via-primary to-primary/70 bg-clip-text text-transparent">
                  Into Invoices
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Stop writing "worked on website" and start billing professionally.
                <br className="hidden md:block" />
                Transform casual descriptions into client-ready invoice line items in seconds.
              </p>
            </div>
            {user ? "" : (
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
                <Button
                  size="lg"
                  className="group relative px-8 py-4 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  onClick={() => setIsDemoOpen(true)}
                >
                  <span className="relative z-10">Try Demo</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-primary/30 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Button>

                <Button
                  onClick={() => handleNavigation("/sign-in")}
                  size="lg"
                  variant="outline"
                  className="px-8 py-4 border-2 border-border hover:border-primary/50 rounded-xl font-semibold transition-all duration-300 hover:bg-primary/5 hover:scale-105"
                >
                  Sign In
                </Button>
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">Hours Saved/Month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">10x</div>
                <div className="text-sm text-muted-foreground">Faster Writing</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">$15</div>
                <div className="text-sm text-muted-foreground">Monthly Premium</div>
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <HowItWorks onTryDemo={() => setIsDemoOpen(true)} />

          {/* Features Section */}
          <section className="py-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Why Choose Deskribe AI?
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Built for professionals who value precision, speed, and elegance in their workflow.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                    <path d="M5 3v4" />
                    <path d="M19 17v4" />
                    <path d="M3 5h4" />
                    <path d="M17 19h4" />
                  </svg>
                }
                title="AI-Powered Precision"
                description="Advanced GPT-4 technology transforms casual descriptions into professional, client-ready language that reflects your expertise."
              />

              <FeatureCard
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M12 2L2 22h20L12 2z" />
                    <path d="M12 8v4" />
                    <circle cx="12" cy="18" r="1" />
                  </svg>
                }
                title="Lightning Fast"
                description="Generate professional invoice line items in seconds. No more spending hours crafting the perfect description for your work."
              />

              <FeatureCard
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M9 12l2 2 4-4" />
                    <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3" />
                    <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3" />
                    <path d="M12 3c0 1-1 3-3 3s-3-2-3-3 1-3 3-3 3 2 3 3" />
                    <path d="M12 21c0-1 1-3 3-3s3 2 3 3-1 3-3 3-3-2-3-3" />
                  </svg>
                }
                title="Smart & Intuitive"
                description="One-click copying, regeneration, and editing. Built for professionals who demand efficiency without compromising quality."
              />
            </div>
          </section>

          {/* CTA Section */}
          {user? " ": (

          <section className="py-20 text-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-3xl blur-xl"></div>
              <Card className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-3xl p-12">
                <CardContent className="p-0">
                  <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                      Ready to Get Started?
                    </span>
                  </h2>
                  <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Join thousands of professionals who've transformed their invoicing process.
                    Start with 3 free generations today.
                  </p>
                  <Button
                    size="lg"
                    className="px-12 py-4 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    onClick={() => handleNavigation("/sign-up")}
                  >
                    Start Free Trial
                  </Button>
                </CardContent>
              </Card>
            </div>
          </section>
          )}
        </div>

        {/* Footer */}
        <footer className="relative z-10 border-t border-border/50 bg-card/30 backdrop-blur-xl">
          <div className="container max-w-7xl mx-auto px-6 md:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent mb-4">
                  Deskribe AI
                </div>
                <p className="text-muted-foreground max-w-md">
                  Transform simple work descriptions into professional invoice line items using the power of AI.
                </p>
              </div>

              {/* <div>
                <h4 className="font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">API</a></li>
                </ul>
              </div> */}

              <div>
                <h4 className="font-semibold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-border/50 mt-12 pt-8 text-center text-sm text-muted-foreground">
              <p>© {new Date().getFullYear()} Deskribe AI. All rights reserved.</p>
            </div>
          </div>
        </footer>

        {/* New Footer */}
        <Footer />

        {/* Dialogs */}
        <DemoDialog open={isDemoOpen} onOpenChange={setIsDemoOpen} />
      </main>
    </>
  );
}
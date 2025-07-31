"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { UserButton, useUser } from "@clerk/nextjs";
import { Menu, X, Sparkles, Zap } from "lucide-react";
import { useUserProfile } from "@/hooks/useUserProfile";

export default function GlobalNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { isSignedIn, user } = useUser();
  const { userProfile } = useUserProfile();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isPremium = userProfile?.subscription_status === 'premium';

  const navigation = [
    { name: 'Home', href: '/', current: pathname === '/' },
    { name: 'Pricing', href: '/pricing', current: pathname === '/pricing' },
    { name: 'Dashboard', href: '/dashboard', current: pathname === '/dashboard', requiresAuth: true },
  ];

  const handleNavigation = (href: string) => {
    setIsMenuOpen(false);
    router.push(href);
  };

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary to-primary/80 dark:from-black dark:to-slate-900 flex items-center justify-center shadow-lg border border-primary/20 dark:border-slate-600 group-hover:scale-105 transition-transform duration-200">
                <Sparkles className="h-5 w-5 text-white dark:text-yellow-300 drop-shadow-sm" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/50 to-primary/30 dark:from-black/50 dark:to-slate-800/30 rounded-2xl blur opacity-60 group-hover:opacity-80 transition-opacity duration-200"></div>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent group-hover:from-primary group-hover:to-primary/80 transition-all duration-300">
                Deskribe AI
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => {
              if (item.requiresAuth && !isSignedIn) return null;
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-primary ${
                    item.current
                      ? 'text-primary border-b-2 border-primary pb-1'
                      : 'text-muted-foreground'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {isSignedIn ? (
              <div className="flex items-center space-x-3">
                {/* Premium Badge */}
                {isPremium && (
                  <div className="flex items-center space-x-1 px-2 py-1 bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 rounded-full border border-yellow-200 dark:border-yellow-800">
                    <Zap className="h-3 w-3 text-yellow-600" />
                    <span className="text-xs font-medium text-yellow-800 dark:text-yellow-200">Premium</span>
                  </div>
                )}
                
                {/* Usage Indicator for Free Users */}
                {!isPremium && userProfile && (
                  <div className="text-xs text-muted-foreground">
                    {userProfile.free_generations_used}/5 used
                  </div>
                )}
                
                <ThemeSwitcher />
                <UserButton 
                  appearance={{
                    elements: {
                      avatarBox: "w-8 h-8"
                    }
                  }}
                />
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <ThemeSwitcher />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleNavigation("/sign-in")}
                >
                  Sign In
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleNavigation("/sign-up")}
                  className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
                >
                  Get Started
                </Button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {isSignedIn && (
              <>
                <ThemeSwitcher />
                <UserButton 
                  appearance={{
                    elements: {
                      avatarBox: "w-7 h-7"
                    }
                  }}
                />
              </>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border/50 py-4">
            <div className="space-y-3">
              {navigation.map((item) => {
                if (item.requiresAuth && !isSignedIn) return null;
                
                return (
                  <button
                    key={item.name}
                    onClick={() => handleNavigation(item.href)}
                    className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      item.current
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
              
              {!isSignedIn && (
                <div className="pt-3 border-t border-border/50 space-y-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleNavigation("/sign-in")}
                    className="w-full justify-start"
                  >
                    Sign In
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleNavigation("/sign-up")}
                    className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
                  >
                    Get Started
                  </Button>
                </div>
              )}
              
              {isSignedIn && !isPremium && userProfile && (
                <div className="pt-3 border-t border-border/50">
                  <div className="text-xs text-muted-foreground px-3">
                    {userProfile.free_generations_used}/5 generations used
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

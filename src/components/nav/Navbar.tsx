import React, { useState } from 'react'
import { Button } from '../ui/button'
import Link from 'next/link'
import { useUserProfile } from '@/hooks/useUserProfile'
import { ThemeSwitcher } from '../theme-switcher'
import { Menu, X, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const { user } = useUserProfile()
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }
  const handleRedirectToSignIn = () => {
    router.push('sign-in')
  }

  return (
    <nav className="sticky top-0  z-50 bg-background/80 backdrop-blur-xl border-b border-border/40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex justify-between items-center h-16 md:h-18">
          {/* Logo */}
          <div className="flex-shrink-0">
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
          </div>

          {/* Desktop Navigation */}
          <div className="hidden sm:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              <Link 
                href="/pricing" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200 relative group"
              >
                Pricing
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link 
                href="/contact" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200 relative group"
              >
                Contact
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </div>

            <div className="flex items-center space-x-3">
              {user ? (
                <Button 
                  asChild
                  variant="default" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <Link href="/dashboard">Dashboard</Link>
                </Button>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button 
                    onClick={handleRedirectToSignIn}
                    variant="default"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    Get Started
                  </Button>
                </div>
              )}
              <ThemeSwitcher />
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="sm:hidden flex items-center space-x-3">
            <ThemeSwitcher />
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              className="text-foreground/80 hover:text-primary hover:bg-primary/10"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`sm:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'max-h-96 opacity-100 visible' 
            : 'max-h-0 opacity-0 invisible overflow-hidden'
        }`}>
          <div className="px-2 pt-2 pb-6 space-y-3 bg-background/95 backdrop-blur-sm border-t border-border/20">
            <Link 
              href="/pricing" 
              onClick={closeMobileMenu}
              className="block px-3 py-2 text-base font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 rounded-md transition-colors duration-200"
            >
              Pricing
            </Link>
            <Link 
              href="/contact" 
              onClick={closeMobileMenu}
              className="block px-3 py-2 text-base font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 rounded-md transition-colors duration-200"
            >
              Contact
            </Link>
            
            <div className="pt-4 space-y-3 border-t border-border/20">
              {user ? (
                <Button 
                  asChild
                  variant="default" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={closeMobileMenu}
                >
                  <Link href="/dashboard">Dashboard</Link>
                </Button>
              ) : (
                <div className="space-y-2">
                  <Button 
                    variant="ghost" 
                    className="w-full text-foreground/80 hover:text-primary hover:bg-primary/10"
                    onClick={closeMobileMenu}
                  >
                    Sign In
                  </Button>
                  <Button 
                    variant="default"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={closeMobileMenu}
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
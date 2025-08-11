"use client";

import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Separator } from "@/components/ui/separator";
import { Menu, Sparkles, Zap, FileText } from "lucide-react";
import UsageTracker from "@/components/UsageTracker";
import GeneratorForm from "@/components/GeneratorForm";
import { ThemeSwitcher } from "@/components/theme-switcher";
import DeleteAccount from "@/components/danger/DeleteAccount";
import SecuritySettings from "@/components/settings/SecuritySettings";
import NotificationSettings from "@/components/settings/NotificationSettings";
import ThemeSettings from "@/components/settings/ThemeSettings";
import ProfileSettings from "@/components/settings/ProfileSettings";
import BillingHistory from "@/components/billing/BillingHistory";
import UpgradeSection from "@/components/upgrade/UpgradeSection";
// import { useUserProfile } from "@/hooks/useUserProfile";
import UsageStats from "@/components/upgrade/UsageStats";
import CurrentPlan from "@/components/upgrade/CurrentPlan";
import BillingPlanCards from "@/components/upgrade/BillingPlanCards";
import { useGenerate } from "@/hooks/useGenerator";
import PreviousGenerations from "@/components/history/PreviousGenerations";
// import { useClerk } from "@clerk/nextjs";
import SideBarNav, { TabKey } from "@/components/sidenav/SideNav";
import OutputCard from "@/components/OutputCard";
import { AnimatedBackground, DashboardSkeleton } from "@/lib/animations/Animations";
import { isUserPremium, SUBSCRIPTION_LIMITS } from "@/lib/constants";
import UpgradePremiumFooter from "@/components/upgrade/UpgradePremiumFooter";
import { useUserProfile } from "@/hooks/useUserProfile";
import ExportOptions from "@/components/ExportOptions";
import BulkGenerator from "@/components/BulkGenerator";
import PremiumPreview from "@/components/PremiumPreview";
import WelcomeModal from "@/components/WelcomeModal";
// import UpgradeModal from "@/components/UpgradeModal";
import { useScrollBehavior } from "@/hooks/useScrollBehavior";
import UpgradeModal from "@/components/upgrade/UpgradeModel";
// import { Metadata } from 'next'

// export const metadata: Metadata = {
//   title: 'Dashboard - Generate Professional Invoice Line Items',
//   description: 'Access your AI-powered invoice generator dashboard. Create professional line items, view generation history, and manage your account.',
//   keywords: [
//     'invoice dashboard',
//     'AI generator',
//     'invoice management',
//     'billing dashboard',
//     'line item generator'
//   ],
//   openGraph: {
//     title: 'Dashboard - Deskribe AI',
//     description: 'Access your AI-powered invoice generator dashboard',
//     url: 'http://localhost:3000/dashboard',
//     images: [
//       {
//         url: '/og-dashboard.png',
//         width: 1200,
//         height: 630,
//         alt: 'Deskribe AI Dashboard',
//       }
//     ],
//   },
//   twitter: {
//     title: 'Dashboard - Deskribe AI',
//     description: 'Access your AI-powered invoice generator dashboard',
//   },
//   alternates: {
//     canonical: 'http://localhost:3000/dashboard',
//   }
// }

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(true); // Default to collapsed (icon-only)
  // const [activeTab, setActiveTab] = useState("generator");

  const [activeTab, setActiveTab] = useState<TabKey>("generator");
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [isHeroExpanded, setIsHeroExpanded] = useState(false);

  const [isUpgrading, setIsUpgrading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { user, userProfile } = useUserProfile();

  // Scroll behavior for hero section and navbar
  const { isScrolled } = useScrollBehavior({
    threshold: 50,
    hideOnScroll: false
  });

  // Ref for auto-scrolling to generated output
  const outputRef = useRef<HTMLDivElement>(null);

  const {
    isGenerating,
    generatedOutput,
    hasGenerated,
    error,
    showUpgradeModal: showUpgradeModalFromGenerator,
    setShowUpgradeModal: setShowUpgradeModalFromGenerator,
    handleGenerate,
    handleRegenerate,
    copyToClipboard,
  } = useGenerate();

  // Function to scroll to generated output
  const scrollToOutput = () => {
    setTimeout(() => {
      outputRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }, 100); // Small delay to ensure the output is rendered
  };

  // Handle hamburger click
  const handleHamburgerClick = () => {
    // On mobile, toggle sidebar open/close
    if (window.innerWidth < 768) {
      setSidebarOpen(!sidebarOpen);
    } else {
      // On desktop, toggle collapse/expand
      setIsCollapsed(!isCollapsed);
    }
  };

  const handleUpgrade = () => {
    setShowUpgradeModal(true);
  };

  // Simulate loading effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Show welcome modal for new users
  useEffect(() => {
    if (userProfile && !isLoading) {
      const hasSeenWelcome = localStorage.getItem('deskribe-welcome-seen');
      if (!hasSeenWelcome) {
        setShowWelcomeModal(true);
      }
    }
  }, [userProfile, isLoading]);

  const handleWelcomeClose = () => {
    setShowWelcomeModal(false);
    localStorage.setItem('deskribe-welcome-seen', 'true');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative">
        <AnimatedBackground />
        <div className="relative z-10 flex min-h-screen">
          <div className={`${isCollapsed ? 'w-20' : 'w-72'} p-6 border-r border-border/50 bg-card/30 backdrop-blur-xl`}>
            <div className="animate-pulse space-y-4">
              <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
                <div className="h-10 w-10 bg-muted/50 rounded-2xl"></div>
                {!isCollapsed && (
                  <div className="space-y-2">
                    <div className="h-4 w-24 bg-muted/50 rounded"></div>
                    <div className="h-3 w-16 bg-muted/30 rounded"></div>
                  </div>
                )}
              </div>
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-12 bg-muted/30 rounded-xl"></div>
              ))}
            </div>
          </div>
          <div className="flex-1 flex flex-col">
            <div className="h-16 bg-card/30 backdrop-blur-xl border-b border-border/50"></div>
            <div className="flex-1 p-8">
              <DashboardSkeleton />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative overflow-hidden">
      <AnimatedBackground />

      <div className=" z-10 min-h-screen">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar - Fixed position */}
        <SideBarNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          isCollapsed={isCollapsed}
          setIsCollapsed={setIsCollapsed}
        />

        {/* Enhanced Sticky Header - Outside main content for proper sticky behavior */}
        <div className={`fixed top-0 right-0 z-50 transition-all duration-300 ${
          // Desktop behavior (unchanged)
          isCollapsed ? 'md:left-20' : 'md:left-72'
          } ${
          // Mobile behavior - adjust left position when sidebar is open
          sidebarOpen ? 'left-72' : 'left-0'
          } ${isScrolled
            ? 'bg-card/95 backdrop-blur-xl border-b border-border/50 shadow-lg'
            : 'bg-card/80 backdrop-blur-sm border-b border-border/30'
          }`}>
          {/* <div className="flex items-center justify-between p-4 md:p-6"> */}
          <div className="flex justify-between items-center gap-4 p-4 md:p-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleHamburgerClick}
              className="hover:bg-muted/50 rounded-xl transition-all duration-300"
            >
              <Menu className="h-5 w-5" />
            </Button>

            {/* Right side - User info and controls */}
            <div className="flex items-center gap-3">
              {/* User Status Badge */}
              {userProfile && (
                <div className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                  isUserPremium(userProfile.subscription_status)
                    ? 'bg-gradient-to-r from-primary/10 to-primary/20 text-primary border border-primary/20'
                    : 'bg-gradient-to-r from-primary/5 to-primary/10 text-primary border border-primary/20'
                }`}>
                  {isUserPremium(userProfile.subscription_status) ? (
                    <>
                      <Zap className="h-3 w-3" />
                      <span>Premium</span>
                    </>
                  ) : (
                    <>
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      <span>Free</span>
                    </>
                  )}
                </div>
              )}

              {/* User Profile Picture */}
              {user && (
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <img
                      src={user.imageUrl}
                      alt={user.fullName || 'User'}
                      className="w-8 h-8 rounded-full border-2 border-primary/20 hover:border-primary/40 transition-colors"
                    />
                    {/* Online status indicator */}
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-primary border-2 border-background rounded-full"></div>
                  </div>

                  {/* User name on larger screens */}
                  <div className="hidden md:flex flex-col">
                    <span className="text-sm font-medium text-foreground">
                      {user.firstName || user.fullName?.split(' ')[0] || 'User'}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {isUserPremium(userProfile?.subscription_status) ? 'Premium Member' : 'Free Member'}
                    </span>
                  </div>
                </div>
              )}

              <ThemeSwitcher />
            </div>
          </div>
          {/* </div> */}
        </div>

        {/* Main Content with dynamic margin and top padding for fixed header */}
        <div className={`flex flex-col min-h-screen transition-all duration-300 ${isCollapsed ? 'md:ml-20' : 'md:ml-72'} ml-0 pt-20`}>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6 md:p-8">
              <div className="max-w-6xl mx-auto space-y-8">
                {/* Smart Hero Section - Minimized by Default, Clickable to Expand */}
                <div
                  className={`relative transition-all duration-500 ease-in-out cursor-pointer ${isHeroExpanded
                      ? 'transform scale-100 opacity-100'
                      : 'transform scale-95 opacity-80 hover:opacity-90 overflow-hidden'
                    }`}
                  style={{
                    maxHeight: isHeroExpanded ? 'none' : '80px',
                  }}
                  onClick={() => setIsHeroExpanded(!isHeroExpanded)}
                >
                  {/* Animated background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 animate-pulse" />

                  {/* Floating particles/dots animation - only when expanded */}
                  {isHeroExpanded && (
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-4 left-1/4 w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                      <div className="absolute top-8 right-1/3 w-1 h-1 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
                      <div className="absolute bottom-6 left-1/2 w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '2s' }} />
                    </div>
                  )}

                  {/* Click indicator when minimized */}
                  {!isHeroExpanded && (
                    <div className="absolute top-2 right-2 text-xs text-muted-foreground bg-background/80 px-2 py-1 rounded-full flex items-center gap-1">
                      <span>Click to expand</span>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  )}

                  <div className={`relative flex flex-col md:flex-row justify-between items-start md:items-center rounded-2xl border bg-card/50 backdrop-blur-sm transition-all duration-300 ${isHeroExpanded ? 'gap-6 p-6' : 'gap-3 p-4'
                    }`}>
                    <div className={`flex-1 transition-all duration-300 ${isHeroExpanded ? 'space-y-3' : 'space-y-1'
                      }`}>
                      {/* Enhanced greeting with time-based message */}
                      <div className="flex items-center gap-3">
                        <div className={`rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg transition-all duration-300 ${isHeroExpanded ? 'w-12 h-12' : 'w-8 h-8'
                          }`}>
                          <span className={isHeroExpanded ? 'text-xl' : 'text-sm'}>👋</span>
                        </div>
                        <div>
                          <h1 className={`font-bold bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent animate-gradient transition-all duration-300 ${isHeroExpanded ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'
                            }`}>
                            Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, {user?.fullName || 'User'}!
                          </h1>
                          {isHeroExpanded && (
                            <p className="text-sm text-muted-foreground mt-1">Ready to create something amazing today?</p>
                          )}
                        </div>
                      </div>

                      {/* Enhanced user info with stats - only show when expanded */}
                      {isHeroExpanded && (
                        <>
                          <div className="flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                              </svg>
                              <span className="text-sm">{user?.primaryEmailAddress?.emailAddress}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all duration-300 ${userProfile?.subscription_status === 'free'
                                ? 'bg-gradient-to-r from-primary/5 to-primary/10 text-primary border border-primary/20'
                                : 'bg-gradient-to-r from-primary/10 to-primary/20 text-primary border border-primary/20'
                                }`}>
                                {isUserPremium(userProfile?.subscription_status) ? '👑 Premium' : '⚡ Free Plan'}
                              </span>

                              {/* Member since badge */}
                              <span className="text-xs px-2 py-1 bg-muted/50 text-muted-foreground rounded-full">
                                Member since {new Date().getFullYear()}
                              </span>
                            </div>
                          </div>

                          {/* Quick stats row */}
                          <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                              <span>Active</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                              </svg>
                              <span>
                                {isUserPremium(userProfile?.subscription_status)
                                  ? "Unlimited generations"
                                  : `${userProfile?.free_generations_used || 0} generations used`
                                }
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span>Last active: Today</span>
                            </div>
                          </div>

                          {/* Additional welcome content when expanded */}
                          <div className="mt-4 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl border border-primary/10">
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded-lg bg-primary/10">
                                <Sparkles className="h-4 w-4 text-primary" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-sm">Welcome to your AI-powered workspace!</h3>
                                <p className="text-xs text-muted-foreground">Transform your work descriptions into professional invoice line items with ease.</p>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Enhanced right side with usage tracker and quick actions - only show when expanded */}
                    {isHeroExpanded && (
                      <div className="flex flex-col items-center gap-4">
                        {/* Usage tracker with enhanced styling */}
                        <div className="relative">
                          <UsageTracker
                            isPremium={isUserPremium(userProfile?.subscription_status)}
                            usedGenerations={userProfile?.free_generations_used || 0}
                            maxGenerations={SUBSCRIPTION_LIMITS.FREE_MONTHLY_LIMIT}
                          />
                        </div>

                        {/* Quick action buttons */}
                        <div className="flex flex-col gap-2 w-full">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveTab("generator");
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                          >
                            <Sparkles className="h-4 w-4" />
                            Start Generating
                          </button>

                          {!isUserPremium(userProfile?.subscription_status) && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowUpgradeModal(true);
                              }}
                              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground rounded-lg transition-colors text-sm font-medium"
                            >
                              <Zap className="h-4 w-4" />
                              Upgrade to Premium
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Subtle bottom border with gradient */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
                </div>

                <style jsx>{`
                  @keyframes gradient {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                  }
                  .animate-gradient {
                    background-size: 200% 200%;
                    animation: gradient 3s ease infinite;
                  }
                `}</style>

                {/* Content based on active tab */}
                {activeTab === "generator" && (
                  <div className="space-y-8">
                    <Tabs defaultValue="generator" className="space-y-6">
                      <TabsList className="bg-card/50 backdrop-blur-xl border border-border/50 p-1 rounded-xl">
                        <TabsTrigger value="generator" className="rounded-lg font-medium">
                          <Zap className="h-4 w-4 mr-2" />
                          Generator
                        </TabsTrigger>
                        <TabsTrigger value="history" className="rounded-lg font-medium">
                          <FileText className="h-4 w-4 mr-2" />
                          History
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="generator" className="space-y-8">
                        {/* Generator Form */}
                        <Card className="relative overflow-hidden bg-card/30 backdrop-blur-xl border border-border/50 shadow-lg">
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
                          <CardHeader className="relative">
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10">
                                <Sparkles className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <CardTitle className="text-xl font-semibold">Generate Invoice Line Item</CardTitle>
                                <p className="text-sm text-muted-foreground">Transform your work into professional descriptions</p>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="relative">
                            <GeneratorForm
                              onGenerate={handleGenerate}
                              isLoading={isGenerating}
                              onSuccess={scrollToOutput}
                              onUpgrade={handleUpgrade}
                            />
                          </CardContent>
                        </Card>

                        {error && (
                          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-destructive">
                            {error}
                          </div>
                        )}

                        {/* Generated Output */}
                        {hasGenerated && generatedOutput && (
                          <div ref={outputRef} className="animate-in slide-in-from-bottom-4 duration-500 space-y-6">
                            <OutputCard
                              generatedText={generatedOutput.generated}
                              onRegenerate={handleRegenerate}
                              onCopy={copyToClipboard}
                              onUpgrade={() => setShowUpgradeModal(true)}
                            />

                            {/* Export Options for Premium Users */}
                            {isUserPremium(userProfile?.subscription_status) && (
                              <ExportOptions
                                generatedText={generatedOutput.generated}
                                inputText={generatedOutput.original || ""}
                                industry="general"
                                onUpgrade={() => setShowUpgradeModal(true)}
                              />
                            )}
                          </div>
                        )}

                        {/* Premium Preview for Free Users */}
                        {!isUserPremium(userProfile?.subscription_status) && !hasGenerated && (
                          <div className="mt-8">
                            <PremiumPreview onUpgrade={() => setShowUpgradeModal(true)} />
                          </div>
                        )}

                        {/* Bulk Generator */}
                        <div className="mt-8">
                          <BulkGenerator onUpgrade={() => setShowUpgradeModal(true)} />
                        </div>
                      </TabsContent>
                      {isUserPremium(userProfile?.subscription_status) ? (
                        <TabsContent value="history">
                          <PreviousGenerations />
                        </TabsContent>

                      ) : (
                        <UpgradePremiumFooter
                          isUpgrading={isUpgrading}
                          handleUpgrade={handleUpgrade}
                        />
                      )}
                    </Tabs>
                  </div>
                )}

                {activeTab === "upgrade" && (
                  <div className="space-y-8">
                    <div className="text-center space-y-4">
                      <h2 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        Upgrade Your Plan
                      </h2>
                      <p className="text-muted-foreground text-lg">
                        Choose the plan that works best for your needs
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      <BillingPlanCards />
                    </div>
                  </div>
                )}

                {activeTab === "billing" && (
                  <div className="space-y-8">
                    <div className="text-center space-y-4">
                      <h2 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        Billing & Usage
                      </h2>
                      <p className="text-muted-foreground text-lg">
                        Manage your subscription and view billing history
                      </p>
                    </div>

                    <CurrentPlan />
                    <UsageStats />

                    {userProfile?.subscription_status === "free" && (
                      <UpgradeSection />
                    )}

                    <BillingHistory />
                  </div>
                )}

                {activeTab === "settings" && (
                  <div className="space-y-8">
                    <div className="text-center space-y-4">
                      <h2 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        Settings
                      </h2>
                      <p className="text-muted-foreground text-lg">
                        Manage your account preferences and settings
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <ProfileSettings />
                      <ThemeSettings />
                      <NotificationSettings />
                      <SecuritySettings />
                      <DeleteAccount />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Modal */}
      <WelcomeModal
        isOpen={showWelcomeModal}
        onClose={handleWelcomeClose}
        userName={user?.firstName || undefined}
      />

      {/* Upgrade Modal */}
      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
      />
    </div>
  );
}
"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import {
  ArrowRight,
  BarChart3,
  CreditCard,
  Home,
  LogOut,
  Settings,
  Menu,
  X,
  Sparkles,
  Zap,
  FileText,
  TrendingUp,
  Crown,
  Copy,
  RefreshCw,
  Edit2,
} from "lucide-react";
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
import { useUserProfile } from "@/hooks/useUserProfile";
import UsageStats from "@/components/upgrade/UsageStats";
import CurrentPlan from "@/components/upgrade/CurrentPlan";
import BillingPlanCards from "@/components/upgrade/BillingPlanCards";
import { useGeneration } from "@/hooks/useGenerator";
import PreviousGenerations from "@/components/history/PreviousGenerations";
import { useClerk } from "@clerk/nextjs";
import SideBarNav from "@/components/sidenav/SideNav";
import OutputCard from "@/components/OutputCard";
import { AnimatedBackground, DashboardSkeleton } from "@/lib/animations/Animations";
import { copyToClipboard, handleGenerateWithRetry } from "@/lib/generate";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("generator");
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { user, userProfile } = useUserProfile();
  
  // Generator-related states
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [generatedOutput, setGeneratedOutput] = useState(null);
  
  const { signOut } = useClerk();

  // Handle hamburger click
  const handleHamburgerClick = () => {
    // On mobile, toggle sidebar open/close
    if (window.innerWidth < 768) {
      setSidebarOpen(!sidebarOpen);
    } else {
      // On desktop, toggle collapse
      setIsCollapsed(!isCollapsed);
    }
  };

  // // Generate function with retry logic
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
      
  //     setGeneratedOutput({
  //       original: description,
  //       generated: data.description,
  //       remaining: data.remaining,
  //     });
      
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

  // // Copy to clipboard function
  // const copyToClipboard = async (text: string) => {
  //   try {
  //     await navigator.clipboard.writeText(text);
  //     toast.success('Copied to clipboard! 📋');
  //   } catch (err) {
  //     toast.error('Failed to copy');
  //   }
  // };

  const handleUpgrade = async () => {
    setIsUpgrading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      alert("Stripe checkout would open here!");
    } finally {
      setIsUpgrading(false);
    }
  };

  const handleRegenerate = () => {
    if (generatedOutput) {
      handleGenerateWithRetry(generatedOutput.original, "technology");
    }
  };

  // Simulate loading effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative">
        <AnimatedBackground />
        <div className="relative z-10 flex min-h-screen">
          <div className="w-72 p-6 border-r border-border/50 bg-card/30 backdrop-blur-xl">
            <div className="animate-pulse space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-muted/50 rounded-2xl"></div>
                <div className="space-y-2">
                  <div className="h-4 w-24 bg-muted/50 rounded"></div>
                  <div className="h-3 w-16 bg-muted/30 rounded"></div>
                </div>
              </div>
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-12 bg-muted/30 rounded-xl"></div>
              ))}
            </div>
          </div>
          <div className="flex-1 p-8">
            <DashboardSkeleton />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 flex min-h-screen">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <SideBarNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          isCollapsed={isCollapsed}
          setIsCollapsed={setIsCollapsed}
        />

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 bg-card/30 backdrop-blur-xl border-b border-border/50">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleHamburgerClick}
              className="hover:bg-muted/50 rounded-xl transition-all duration-300"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <ThemeSwitcher />
          </div>

          <div className="p-6 md:p-8">
            <div className="max-w-6xl mx-auto space-y-8">
              {/* Header */}
              <div className="relative overflow-hidden">
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 animate-pulse" />

                {/* Floating particles/dots animation */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-4 left-1/4 w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <div className="absolute top-8 right-1/3 w-1 h-1 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
                  <div className="absolute bottom-6 left-1/2 w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '2s' }} />
                </div>

                <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-6 rounded-2xl border bg-card/50 backdrop-blur-sm">
                  <div className="space-y-3 flex-1">
                    {/* Enhanced greeting with time-based message */}
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                        <span className="text-xl">👋</span>
                      </div>
                      <div>
                        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent animate-gradient">
                          Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, {user?.fullName || 'User'}!
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">Ready to create something amazing today?</p>
                      </div>
                    </div>

                    {/* Enhanced user info with stats */}
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                        </svg>
                        <span className="text-sm">{user?.primaryEmailAddress?.emailAddress}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all duration-300 ${userProfile?.subscription_status === 'free'
                          ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 border border-blue-200/20'
                          : 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10 text-yellow-600 border border-yellow-200/20'
                          }`}>
                          {userProfile?.subscription_status === 'free' ? '⚡ Free Plan' : '👑 Premium'}
                        </span>

                        {/* Member since badge */}
                        <span className="text-xs px-2 py-1 bg-muted/50 text-muted-foreground rounded-full">
                          Member since {new Date().getFullYear()}
                        </span>
                      </div>
                    </div>

                    {/* Quick stats row */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        <span>Active</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span>{userProfile?.free_generations_used || 0} generations used</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>Last active: Today</span>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced right side with usage tracker and quick actions */}
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    {/* Usage tracker with enhanced styling */}
                    <div className="relative">
                      <UsageTracker
                        isPremium={userProfile?.subscription_status !== 'free'}
                        usedGenerations={userProfile?.free_generations_used || 0}
                        maxGenerations={3}
                      />
                    </div>
                  </div>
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
                            onGenerate={handleGenerateWithRetry}
                            isLoading={isGenerating}
                          />
                        </CardContent>
                      </Card>

                      {/* Error Display */}
                      {error && (
                        <Card className="border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-800">
                          <CardContent className="p-4">
                            <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                              <X className="h-4 w-4" />
                              <span className="text-sm font-medium">{error}</span>
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {/* Results Section */}
                      <OutputCard
                        generatedOutput={generatedOutput}
                        copyToClipboard={copyToClipboard}
                        handleRegenerate={handleRegenerate}
                      />

                      {/* Upgrade CTA for free users */}
                      {userProfile?.subscription_status === "free" && (
                        <Card className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-purple-500/10 border border-primary/20 shadow-lg">
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
                          <CardContent className="relative p-8">
                            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                              <div className="text-center md:text-left">
                                <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                                  <Crown className="h-5 w-5 text-primary" />
                                  <h3 className="text-xl font-semibold">Upgrade to Premium</h3>
                                </div>
                                <p className="text-muted-foreground">
                                  Get unlimited generations, priority support, and advanced features
                                </p>
                              </div>
                              <Button
                                size="lg"
                                className="group relative px-8 py-4 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                                onClick={handleUpgrade}
                                disabled={isUpgrading}
                              >
                                {isUpgrading ? (
                                  <>
                                    <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                                    Processing...
                                  </>
                                ) : (
                                  <>
                                    Upgrade Now
                                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                  </>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-primary/30 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </TabsContent>

                    <TabsContent value="history">
                      <PreviousGenerations />
                    </TabsContent>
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

                  <div className="space-y-6">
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
  );
}
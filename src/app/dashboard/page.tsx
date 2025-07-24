"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner"; // Added missing import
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


export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("generator");
  const [isUpgrading, setIsUpgrading] = useState(false);
  const { user, userProfile } = useUserProfile()
   // Form state - these are the arguments you were asking about!
  const [description, setDescription] = useState('');
  const [industry, setIndustry] = useState('');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState(null);
  // Custom hook for generation logic
  // const { generateDescription, isGenerating, error } = useGeneration();
  const [generatedOutput, setGeneratedOutput] = useState(null); // <- local

  // Handle form submission - Fixed typo ***********************
//   const handleSubmitGeneration = async () => {
//   if (!description.trim()) {
//     toast.error('Please enter a work description');
//     return;
//   }

//   const result = await generateDescription(description, industry);
  
//   console.log(result)

//   if (result?.needsUpgrade) {
//     setShowUpgradeModal(true);
//   }

//   if (result?.success) {
//     setGeneratedOutput({
//       original: description,
//       generated: result?.data?.description,
//       remaining: result?.data?.remaining,
//     });
//     toast.success('Description generated successfully!');
//   }
// };


// Alternative version with retry logic
const handleGenerateWithRetry = async (
  description: string, 
  industry: string, 
  retryCount = 0
) => {
  const MAX_RETRIES = 2;

  if (!description.trim()) {
    toast.error('Please enter a work description');
    return;
  }

  setIsGenerating(true);
  if (retryCount === 0) setError(null);

  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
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

      // Retry on server errors (500, 502, 503)
      if (response.status >= 500 && retryCount < MAX_RETRIES) {
        toast.info(`Server error, retrying... (${retryCount + 1}/${MAX_RETRIES})`);
        setTimeout(() => {
          handleGenerateWithRetry(description, industry, retryCount + 1);
        }, 1000 * (retryCount + 1)); // Exponential backoff
        return;
      }

      throw new Error(data.error || `Server error: ${response.status}`);
    }

    // Success
    setGeneratedOutput({
      original: description,
      generated: data.description,
      remaining: data.remaining,
    });

    toast.success('Professional description generated!');

  } catch (error) {
    console.error('Generation error:', error);
    
    // Retry on network errors
    if (retryCount < MAX_RETRIES && error instanceof TypeError) {
      toast.info(`Network error, retrying... (${retryCount + 1}/${MAX_RETRIES})`);
      setTimeout(() => {
        handleGenerateWithRetry(description, industry, retryCount + 1);
      }, 1000 * (retryCount + 1));
      return;
    }

    const errorMessage = error instanceof Error 
      ? error.message 
      : 'Failed to generate description. Please try again.';
    
    setError(errorMessage);
    toast.error(errorMessage);

  } finally {
    setIsGenerating(false);
  }
};

//  ****************************************************

  // Copy to clipboard function
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy');
    }
  };

  // **************************************************

  // Handle upgrade if not premium.
  const handleUpgrade = async () => {
    setIsUpgrading(true);
    try {
      // Simulate Stripe checkout
      await new Promise((resolve) => setTimeout(resolve, 2000));
      alert("Stripe checkout would open here!");
    } finally {
      setIsUpgrading(false);
    }
  };

  const OutputCard = ({ originalText = "", generatedText = "" }) => (
    <div className="space-y-4">
      <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-md">
        <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
          Original Description
        </h4>
        <p>{originalText}</p>
      </div>
      <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-md border border-blue-100 dark:border-blue-900/50">
        <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
          Professional Line Item
        </h4>
        <p className="font-medium">{generatedText}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm">
          Copy to Clipboard
        </Button>
        <Button variant="outline" size="sm">
          Regenerate
        </Button>
        <Button variant="outline" size="sm">
          Edit
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-gray-950 dark:to-black">
      <div className="flex min-h-screen">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar Navigation */}
        <div
          className={`
          fixed md:static inset-y-0 left-0 z-50 w-64 md:w-64 lg:w-64 xl:w-64
          flex flex-col bg-white dark:bg-gray-950 border-r border-slate-200 dark:border-gray-800 p-4
          transform transition-transform duration-200 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
          md:flex
        `}
        >
          <div className="flex items-center justify-between mb-8 px-2">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 mr-2" />
              <h1 className="text-xl font-bold">Deskribe AI</h1>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <nav className="space-y-1">
            <Button
              variant={activeTab === "generator" ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("generator")}
            >
              <div className="flex items-center">
                <Home className="mr-2 h-4 w-4" />
                Dashboard
              </div>
            </Button>

            <Button
              variant={activeTab === "upgrade" ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("upgrade")}
            >
              <div className="flex items-center">
                <BarChart3 className="mr-2 h-4 w-4" />
                Upgrade Plan
              </div>
            </Button>

            <Button
              variant={activeTab === "billing" ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("billing")}
            >
              <div className="flex items-center">
                <CreditCard className="mr-2 h-4 w-4" />
                Billing
              </div>
            </Button>

            <Button
              variant={activeTab === "settings" ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("settings")}
            >
              <div className="flex items-center">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </div>
            </Button>

            <Separator className="my-4" />

            <Button
              variant="ghost"
              className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
            >
              <div className="flex items-center">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </div>
            </Button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto md:ml-0">
          {/* Mobile Header */}
          <div className="flex items-center justify-between mb-6 md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <ThemeSwitcher />
          </div>
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">
                  Welcome back, {user?.fullName}
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  {user?.primaryEmailAddress?.emailAddress}
                </p>
              </div>

              <div className="flex items-center gap-4 mt-4 md:mt-0">
                <div className="hidden md:block">
                  <ThemeSwitcher />
                </div>
                <UsageTracker
                  // isPremium={userProfile?.subscription_status}
                  usedGenerations={userProfile?.free_generations_used}
                  maxGenerations={3}
                />
              </div>
            </div>

            {/* Content based on active tab */}
            <div className="mb-8">
              {activeTab === "generator" && (
                <div className="space-y-8">
                  <Tabs defaultValue="generator">
                    <TabsList>
                      <TabsTrigger value="generator">Generator</TabsTrigger>
                      <TabsTrigger value="history">History</TabsTrigger>
                    </TabsList>

                    <TabsContent value="generator" className="mt-6 space-y-8">
                      {/* Generator Form */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Generate Invoice Line Item</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <GeneratorForm
                            onGenerate={handleGenerateWithRetry}
                            isLoading={isGenerating}
                          />
                        </CardContent>
                      </Card>

                      {/* Results Section */}
                      {generatedOutput && (
                        <Card>
                          <CardHeader>
                            <CardTitle>Generated Result</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-md">
                                <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
                                  Original Description
                                </h4>
                                <p>{generatedOutput.original}</p>
                              </div>
                              <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-md border border-blue-100 dark:border-blue-900/50">
                                <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
                                  Professional Line Item
                                </h4>
                                <p className="font-medium">
                                  {generatedOutput.generated}
                                </p>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                <Button 
                                type="submit"
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => copyToClipboard(generatedOutput.generated)}
                                >
                                  Copy to Clipboard
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() =>
                                    handleSubmitGeneration()
                                  }
                                >
                                  Regenerate
                                </Button>
                                <Button variant="outline" size="sm">
                                  Edit
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {/* Upgrade CTA for free users */}
                      {userProfile?.subscription_status === "free" && (
                        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border-blue-100 dark:border-blue-900/50">
                          <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row justify-between items-center">
                              <div className="mb-4 md:mb-0">
                                <h3 className="text-lg font-semibold">
                                  Upgrade to Premium
                                </h3>
                                <p className="text-slate-600 dark:text-slate-300 mt-1">
                                  Get unlimited generations and premium features
                                </p>
                              </div>
                              <Button
                                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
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
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                  </>
                                )}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </TabsContent>

                    <TabsContent value="history" className="mt-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Generation History</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-slate-500 dark:text-slate-400">
                            Your previous generations will appear here.
                          </p>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </div>
              )}

              {activeTab === "upgrade" && (
                <div className="space-y-6">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-2">
                      Upgrade Your Plan
                    </h2>
                    <p className="text-muted-foreground">
                      Choose the plan that works best for you
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <BillingPlanCards />
                  </div>
                </div>
              )}

              {activeTab === "billing" && (
                <div className="space-y-6">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-2">Billing & Usage</h2>
                    <p className="text-muted-foreground">
                      Manage your subscription and view billing history
                    </p>
                  </div>

                  {/* Current Plan */}
                  <CurrentPlan />

                  {/* Usage Stats */}
                  <UsageStats />

                  {/* Upgrade Section */}
                  {userProfile?.subscription_status == "free" && (
                    <UpgradeSection />
                  )}

                  {/* Billing History */}
                  <BillingHistory />
                </div>
              )}

              {activeTab === "settings" && (
                <div className="space-y-6">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-2">Settings</h2>
                    <p className="text-muted-foreground">
                      Manage your account preferences and settings
                    </p>
                  </div>

                  {/* Profile Settings */}
                  <ProfileSettings />

                  {/* Appearance Settings */}
                  <ThemeSettings />

                  {/* Notification Settings */}
                  <NotificationSettings />

                  {/* Security Settings */}
                  <SecuritySettings />

                  {/* Danger Zone */}
                  <DeleteAccount />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
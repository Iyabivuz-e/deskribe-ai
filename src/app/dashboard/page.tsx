"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BarChart3,
  CreditCard,
  Home,
  LogOut,
  Settings,
  Menu,
  X,
  Check,
  Sparkles,
  User,
  Bell,
  Shield,
  Palette,
} from "lucide-react";
import UsageTracker from "@/components/UsageTracker";
import GeneratorForm from "@/components/GeneratorForm";
import { ThemeSwitcher } from "@/components/theme-switcher";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("generator");
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState<{
    original: string;
    generated: string;
  } | null>(null);

  // Mock user data - in a real app this would come from authentication
  const user = {
    name: "John Doe",
    email: "john@example.com",
    isPremium: false,
    usedGenerations: 1,
    maxGenerations: 3,
  };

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

  const handleGenerate = async (description: string, industry: string) => {
    setIsGenerating(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const sampleOutputs = [
      "WordPress CMS Maintenance & CSS Debugging: Updated core system to latest secure version and resolved cascading style sheet rendering issues to restore proper website functionality.",
      "Full-Stack Web Application Development: Architected and implemented responsive user interface with modern JavaScript frameworks, integrated secure authentication system, and optimized database performance.",
      "Brand Identity Design & Implementation: Created comprehensive visual identity system including logo design, color palette, typography guidelines, and applied across all digital and print marketing materials.",
      "Digital Marketing Campaign Strategy: Developed and executed multi-channel marketing campaign with targeted audience segmentation, A/B tested creative assets, and achieved measurable ROI improvements.",
    ];

    const randomOutput =
      sampleOutputs[Math.floor(Math.random() * sampleOutputs.length)];

    setGeneratedOutput({
      original: description,
      generated: randomOutput,
    });

    setIsGenerating(false);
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
                  Welcome back, {user.name}
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  {user.email}
                </p>
              </div>

              <div className="flex items-center gap-4 mt-4 md:mt-0">
                <div className="hidden md:block">
                  <ThemeSwitcher />
                </div>
                <UsageTracker
                  isPremium={user.isPremium}
                  usedGenerations={user.usedGenerations}
                  maxGenerations={user.maxGenerations}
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
                            onGenerate={handleGenerate}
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
                                <Button variant="outline" size="sm">
                                  Copy to Clipboard
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() =>
                                    handleGenerate(
                                      generatedOutput.original,
                                      "technology",
                                    )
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
                      {!user.isPremium && (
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
                    {/* Free Plan */}
                    <Card className="relative">
                      <CardHeader>
                        <CardTitle className="text-xl">Free Plan</CardTitle>
                        <div className="text-3xl font-bold">
                          $0
                          <span className="text-sm font-normal text-muted-foreground">
                            /month
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <ul className="space-y-2">
                          <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />3 AI
                            generations per month
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            Basic invoice line items
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            Copy to clipboard
                          </li>
                        </ul>
                        <Button variant="outline" className="w-full" disabled>
                          Current Plan
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Premium Plan */}
                    <Card className="relative border-2 border-primary">
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-primary text-primary-foreground">
                          <Sparkles className="h-3 w-3 mr-1" />
                          Recommended
                        </Badge>
                      </div>
                      <CardHeader>
                        <CardTitle className="text-xl">Premium Plan</CardTitle>
                        <div className="text-3xl font-bold">
                          $19
                          <span className="text-sm font-normal text-muted-foreground">
                            /month
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <ul className="space-y-2">
                          <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            Unlimited AI generations
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            Advanced customization
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            Generation history & templates
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            Priority support
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            Export to multiple formats
                          </li>
                        </ul>
                        <Button
                          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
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
                              <Sparkles className="mr-2 h-4 w-4" />
                              Upgrade to Premium
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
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
                  <Card>
                    <CardHeader>
                      <CardTitle>Current Plan</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-semibold">
                            {user.isPremium ? "Premium Plan" : "Free Plan"}
                          </h3>
                          <p className="text-muted-foreground">
                            {user.isPremium
                              ? "Unlimited generations and premium features"
                              : "3 generations per month"}
                          </p>
                        </div>
                        {user.isPremium ? (
                          <Badge className="bg-gradient-to-r from-indigo-500 to-purple-600">
                            <Sparkles className="h-3 w-3 mr-1" /> Premium
                          </Badge>
                        ) : (
                          <Badge variant="outline">Free</Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Usage Stats */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Usage Statistics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                          <div className="text-2xl font-bold">
                            {user.usedGenerations}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Generations Used
                          </div>
                        </div>
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                          <div className="text-2xl font-bold">
                            {user.maxGenerations - user.usedGenerations}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Remaining
                          </div>
                        </div>
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                          <div className="text-2xl font-bold">
                            {user.maxGenerations}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Monthly Limit
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Upgrade Section */}
                  {!user.isPremium && (
                    <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border-blue-100 dark:border-blue-900/50">
                      <CardHeader>
                        <CardTitle>Upgrade to Premium</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold mb-2">
                              Premium Features:
                            </h4>
                            <ul className="space-y-1 text-sm">
                              <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-green-500" />
                                Unlimited AI generations
                              </li>
                              <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-green-500" />
                                Advanced customization
                              </li>
                              <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-green-500" />
                                Generation history
                              </li>
                              <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-green-500" />
                                Priority support
                              </li>
                            </ul>
                          </div>
                          <div className="flex flex-col justify-center">
                            <div className="text-center mb-4">
                              <span className="text-3xl font-bold">$19</span>
                              <span className="text-muted-foreground">
                                /month
                              </span>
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
                                  <Sparkles className="h-4 w-4 mr-2" />
                                  Upgrade Now
                                </>
                              )}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Billing History */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Billing History</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {user.isPremium ? (
                        <div className="space-y-3">
                          <div className="flex justify-between items-center py-2 border-b">
                            <div>
                              <p className="font-medium">Premium Plan</p>
                              <p className="text-sm text-muted-foreground">
                                Dec 1, 2024
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium">$19.00</p>
                              <Badge variant="outline" className="text-xs">
                                Paid
                              </Badge>
                            </div>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b">
                            <div>
                              <p className="font-medium">Premium Plan</p>
                              <p className="text-sm text-muted-foreground">
                                Nov 1, 2024
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium">$19.00</p>
                              <Badge variant="outline" className="text-xs">
                                Paid
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="text-muted-foreground">
                          No billing history available. Upgrade to Premium to
                          see your billing history.
                        </p>
                      )}
                    </CardContent>
                  </Card>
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
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        Profile Settings
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">
                            Full Name
                          </label>
                          <div className="mt-1 p-2 bg-muted/30 rounded-md">
                            {user.name}
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium">Email</label>
                          <div className="mt-1 p-2 bg-muted/30 rounded-md">
                            {user.email}
                          </div>
                        </div>
                      </div>
                      <Button variant="outline">Edit Profile</Button>
                    </CardContent>
                  </Card>

                  {/* Appearance Settings */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Palette className="h-5 w-5" />
                        Appearance
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Theme</h4>
                          <p className="text-sm text-muted-foreground">
                            Choose your preferred theme
                          </p>
                        </div>
                        <ThemeSwitcher />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Notification Settings */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Bell className="h-5 w-5" />
                        Notifications
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">Email Notifications</h4>
                            <p className="text-sm text-muted-foreground">
                              Receive updates about your account
                            </p>
                          </div>
                          <Button variant="outline" size="sm">
                            Configure
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">Usage Alerts</h4>
                            <p className="text-sm text-muted-foreground">
                              Get notified when approaching limits
                            </p>
                          </div>
                          <Button variant="outline" size="sm">
                            Configure
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Security Settings */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5" />
                        Security
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">Change Password</h4>
                            <p className="text-sm text-muted-foreground">
                              Update your account password
                            </p>
                          </div>
                          <Button variant="outline" size="sm">
                            Change
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">
                              Two-Factor Authentication
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Add an extra layer of security
                            </p>
                          </div>
                          <Button variant="outline" size="sm">
                            Enable
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Danger Zone */}
                  <Card className="border-destructive/50">
                    <CardHeader>
                      <CardTitle className="text-destructive">
                        Danger Zone
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-destructive">
                            Delete Account
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Permanently delete your account and all data
                          </p>
                        </div>
                        <Button variant="destructive" size="sm">
                          Delete Account
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

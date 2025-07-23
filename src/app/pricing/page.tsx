"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Check, Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly",
  );

  const plans = {
    free: {
      name: "Free",
      price: { monthly: 0, yearly: 0 },
      description: "Perfect for trying out Deskribe AI",
      features: [
        "3 AI generations per month",
        "Basic invoice line items",
        "Copy to clipboard",
        "Email support",
      ],
      limitations: [
        "Limited to 3 generations",
        "No history tracking",
        "Basic support only",
      ],
    },
    premium: {
      name: "Premium",
      price: { monthly: 19, yearly: 190 },
      description: "For professionals who need unlimited access",
      features: [
        "Unlimited AI generations",
        "Advanced line item customization",
        "Generation history & templates",
        "Industry-specific optimization",
        "Priority support",
        "Export to multiple formats",
        "Team collaboration (coming soon)",
      ],
      popular: true,
    },
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <div className="container mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <Link href="/">
            <Button variant="ghost" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <ThemeSwitcher />
        </div>

        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start free and upgrade when you need more power
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <Tabs
            value={billingCycle}
            onValueChange={(value) =>
              setBillingCycle(value as "monthly" | "yearly")
            }
            className="w-auto"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="yearly" className="relative">
                Yearly
                <Badge className="ml-2 bg-green-500 hover:bg-green-600 text-white text-xs">
                  Save 17%
                </Badge>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <Card className="relative bg-card border">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl font-bold">
                {plans.free.name}
              </CardTitle>
              <div className="mt-4">
                <span className="text-4xl font-bold">
                  ${plans.free.price[billingCycle]}
                </span>
                <span className="text-muted-foreground">
                  /{billingCycle === "monthly" ? "month" : "year"}
                </span>
              </div>
              <p className="text-muted-foreground mt-2">
                {plans.free.description}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                  Features
                </h4>
                {plans.free.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                  Limitations
                </h4>
                {plans.free.limitations.map((limitation, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="h-4 w-4 rounded-full bg-muted flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      {limitation}
                    </span>
                  </div>
                ))}
              </div>
              <Button className="w-full" variant="outline">
                Get Started Free
              </Button>
            </CardContent>
          </Card>

          {/* Premium Plan */}
          <Card className="relative bg-card border-2 border-primary">
            {plans.premium.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground px-3 py-1">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Most Popular
                </Badge>
              </div>
            )}
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl font-bold">
                {plans.premium.name}
              </CardTitle>
              <div className="mt-4">
                <span className="text-4xl font-bold">
                  ${plans.premium.price[billingCycle]}
                </span>
                <span className="text-muted-foreground">
                  /{billingCycle === "monthly" ? "month" : "year"}
                </span>
                {billingCycle === "yearly" && (
                  <div className="text-sm text-green-600 dark:text-green-400 mt-1">
                    Save $
                    {plans.premium.price.monthly * 12 -
                      plans.premium.price.yearly}{" "}
                    per year
                  </div>
                )}
              </div>
              <p className="text-muted-foreground mt-2">
                {plans.premium.description}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                  Everything in Free, plus:
                </h4>
                {plans.premium.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <Sparkles className="h-4 w-4 mr-2" />
                Upgrade to Premium
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">
                  Can I change plans anytime?
                </h3>
                <p className="text-muted-foreground">
                  Yes, you can upgrade or downgrade your plan at any time.
                  Changes will be reflected in your next billing cycle.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">
                  What happens if I exceed my free limit?
                </h3>
                <p className="text-muted-foreground">
                  Once you've used your 3 free generations, you'll need to
                  upgrade to Premium to continue generating invoice line items.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">
                  Is there a money-back guarantee?
                </h3>
                <p className="text-muted-foreground">
                  Yes, we offer a 30-day money-back guarantee for all Premium
                  subscriptions. No questions asked.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}

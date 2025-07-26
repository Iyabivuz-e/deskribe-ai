"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { 
  Check, 
  Sparkles, 
  ArrowLeft, 
  Crown, 
  Zap, 
  Shield,
  Clock,
  Users,
  FileText,
  Download,
  Headphones,
  Star,
  TrendingUp
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/nav/Navbar";

// Loading Skeleton Component
const LoadingSkeleton = () => (
  <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center">
    <div className="flex flex-col items-center space-y-4">
      <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      <div className="text-sm text-muted-foreground animate-pulse">Loading...</div>
    </div>
  </div>
);

// Animated Background Component
const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden">
    {/* Gradient Orbs */}
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/20 to-primary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
  </div>
);

// Feature Item Component
const FeatureItem = ({ icon: Icon, text, included = true }) => (
  <div className="flex items-center gap-3 group">
    <div className={`p-1 rounded-lg ${included ? 'bg-green-500/20' : 'bg-muted/30'}`}>
      {included ? (
        <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
      ) : (
        <div className="h-4 w-4 rounded-full bg-muted-foreground/30" />
      )}
    </div>
    <div className="flex items-center gap-2 flex-1">
      {Icon && <Icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors duration-300" />}
      <span className={`text-sm ${included ? 'text-foreground' : 'text-muted-foreground'} group-hover:text-primary transition-colors duration-300`}>
        {text}
      </span>
    </div>
  </div>
);

// Pricing Card Component
const PricingCard = ({ plan, billingCycle, isPopular, onSelect, isLoading }) => (
  <Card className={`group relative overflow-hidden bg-card/30 backdrop-blur-xl border transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${
    isPopular 
      ? 'border-primary/50 shadow-2xl shadow-primary/10 scale-105' 
      : 'border-border/50 hover:border-primary/30'
  }`}>
    {/* Gradient Overlay */}
    <div className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-500 ${
      isPopular 
        ? 'from-primary/10 via-primary/5 to-transparent opacity-100' 
        : 'from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100'
    }`}></div>
    
    {/* Popular Badge */}
    {isPopular && (
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
        <Badge className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground px-4 py-2 shadow-xl">
          <Crown className="h-4 w-4 mr-2" />
          Most Popular
        </Badge>
      </div>
    )}

    <CardHeader className="relative text-center pb-8 pt-8">
      <div className="flex justify-center mb-4">
        <div className={`p-4 rounded-2xl bg-gradient-to-br ${
          plan.name === 'Free' 
            ? 'from-muted/50 to-muted/30' 
            : 'from-primary/20 to-primary/10'
        }`}>
          {plan.name === 'Free' ? (
            <Zap className="h-8 w-8 text-muted-foreground" />
          ) : (
            <Crown className="h-8 w-8 text-primary" />
          )}
        </div>
      </div>
      
      <CardTitle className="text-2xl font-bold mb-2">
        <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          {plan.name}
        </span>
      </CardTitle>
      
      <div className="mt-6 mb-4">
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            ${plan.price[billingCycle]}
          </span>
          <span className="text-muted-foreground text-lg">
            /{billingCycle === "monthly" ? "mo" : "yr"}
          </span>
        </div>
        {billingCycle === "yearly" && plan.name !== "Free" && (
          <div className="mt-2">
            <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
              <TrendingUp className="h-3 w-3 mr-1" />
              Save ${plan.price.monthly * 12 - plan.price.yearly}/year
            </Badge>
          </div>
        )}
      </div>
      
      <p className="text-muted-foreground text-sm">
        {plan.description}
      </p>
    </CardHeader>

    <CardContent className="relative space-y-6 px-8 pb-8">
      {/* Features */}
      <div className="space-y-4">
        <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground flex items-center gap-2">
          <Star className="h-4 w-4" />
          {plan.name === "Free" ? "Included Features" : "Everything in Free, plus:"}
        </h4>
        <div className="space-y-3">
          {plan.features.map((feature, index) => (
            <FeatureItem 
              key={index} 
              icon={feature.icon} 
              text={feature.text} 
              included={true} 
            />
          ))}
        </div>
      </div>

      {/* Limitations for Free Plan */}
      {plan.limitations && (
        <div className="space-y-4">
          <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Limitations
          </h4>
          <div className="space-y-3">
            {plan.limitations.map((limitation, index) => (
              <FeatureItem 
                key={index} 
                text={limitation} 
                included={false} 
              />
            ))}
          </div>
        </div>
      )}

      {/* CTA Button */}
      <Button
        className={`w-full h-12 font-semibold rounded-xl transition-all duration-300 hover:scale-[1.02] ${
          plan.name === "Free"
            ? "bg-muted/50 hover:bg-muted/70 text-foreground border border-border/50 hover:border-primary/30"
            : "bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground shadow-lg hover:shadow-xl"
        }`}
        onClick={() => onSelect(plan.name)}
        disabled={isLoading}
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
            Processing...
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {plan.name === "Free" ? (
              <>
                <Zap className="h-5 w-5" />
                Get Started Free
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                Upgrade to Premium
              </>
            )}
          </div>
        )}
      </Button>
    </CardContent>
  </Card>
);

// FAQ Item Component
const FAQItem = ({ question, answer }) => (
  <Card className="group bg-card/30 backdrop-blur-xl border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-lg">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <CardContent className="relative p-6">
      <h3 className="font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
        {question}
      </h3>
      <p className="text-muted-foreground leading-relaxed">
        {answer}
      </p>
    </CardContent>
  </Card>
);

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNavigation = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    router.push("/");
  };

  const handlePlanSelect = async (planName) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (planName === "Free") {
      router.push("/sign-up");
    } else {
      // Handle premium plan selection
      alert("Stripe checkout would open here!");
    }
    setIsLoading(false);
  };

  const plans = {
    free: {
      name: "Free",
      price: { monthly: 0, yearly: 0 },
      description: "Perfect for trying out Deskribe AI",
      features: [
        { icon: Zap, text: "3 AI generations per month" },
        { icon: FileText, text: "Basic invoice line items" },
        { icon: null, text: "Copy to clipboard" },
        { icon: Headphones, text: "Email support" },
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
        { icon: Sparkles, text: "Unlimited AI generations" },
        { icon: FileText, text: "Advanced line item customization" },
        { icon: Clock, text: "Generation history & templates" },
        { icon: TrendingUp, text: "Industry-specific optimization" },
        { icon: Headphones, text: "Priority support" },
        { icon: Download, text: "Export to multiple formats" },
        { icon: Users, text: "Team collaboration (coming soon)" },
      ],
      popular: true,
    },
  };

  const faqs = [
    {
      question: "Can I change plans anytime?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
    },
    {
      question: "What happens if I exceed my free limit?",
      answer: "Once you've used your 3 free generations, you'll need to upgrade to Premium to continue generating invoice line items."
    },
    {
      question: "Is there a money-back guarantee?",
      answer: "Yes, we offer a 30-day money-back guarantee for all Premium subscriptions. No questions asked."
    },
    {
      question: "How does the AI generation work?",
      answer: "Our AI analyzes your work description and transforms it into professional, client-ready language using advanced GPT-4 technology."
    },
    {
      question: "Can I export my generated content?",
      answer: "Premium users can export their generated line items in multiple formats including PDF, Word, and plain text."
    }
  ];

  if (!mounted) return <LoadingSkeleton />;

  return (
    <>
      {isLoading && <LoadingSkeleton />}
      
      <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
        <AnimatedBackground />
        
        {/* Noise Texture Overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        ></div>

        <div className="relative z-10">
          {/* Header */}
          <div className="container max-w-7xl mx-auto px-6 py-8">
            {/* Hero Section */}
            <div className="text-center mb-16 space-y-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-6">
                <Crown className="h-4 w-4 mr-2" />
                Choose Your Plan
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                  Simple Pricing
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary via-primary to-primary/70 bg-clip-text text-transparent">
                  Maximum Value
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Start free and upgrade when you need more power.
                <br className="hidden md:block" />
                No hidden fees, cancel anytime.
              </p>
            </div>

            {/* Billing Toggle */}
            <div className="flex justify-center mb-16">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-2xl blur-xl"></div>
                <Card className="relative bg-card/50 backdrop-blur-xl border border-border/50 p-2 shadow-lg">
                  <Tabs
                    value={billingCycle}
                    onValueChange={(value) => setBillingCycle(value)}
                    className="w-auto"
                  >
                    <TabsList className="grid w-full grid-cols-2 bg-transparent p-1">
                      <TabsTrigger 
                        value="monthly" 
                        className="rounded-xl font-medium data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-lg transition-all duration-300"
                      >
                        Monthly
                      </TabsTrigger>
                      <TabsTrigger 
                        value="yearly" 
                        className="relative rounded-xl font-medium data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-lg transition-all duration-300"
                      >
                        Yearly
                        <Badge className="ml-2 bg-green-500 hover:bg-green-600 text-white text-xs">
                          Save 17%
                        </Badge>
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </Card>
              </div>
            </div>

            {/* Pricing Cards */}
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
              <PricingCard 
                plan={plans.free} 
                billingCycle={billingCycle} 
                isPopular={false}
                onSelect={handlePlanSelect}
                isLoading={isLoading}
              />
              <PricingCard 
                plan={plans.premium} 
                billingCycle={billingCycle} 
                isPopular={true}
                onSelect={handlePlanSelect}
                isLoading={isLoading}
              />
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-20">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50K+</div>
                <div className="text-sm text-muted-foreground">Happy Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</div>
                <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                    Frequently Asked Questions
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground">
                  Everything you need to know about our pricing and features
                </p>
              </div>
              
              <div className="grid gap-6">
                {faqs.map((faq, index) => (
                  <FAQItem key={index} question={faq.question} answer={faq.answer} />
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center mt-20">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-3xl blur-xl"></div>
                <Card className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-3xl p-12 max-w-3xl mx-auto">
                  <CardContent className="p-0 space-y-6">
                    <div className="flex justify-center mb-6">
                      <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10">
                        <Sparkles className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold">
                      <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                        Ready to Get Started?
                      </span>
                    </h3>
                    <p className="text-xl text-muted-foreground">
                      Join thousands of professionals transforming their invoicing process
                    </p>
                    <Button
                      size="lg"
                      className="px-12 py-4 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                      onClick={() => handlePlanSelect("Free")}
                    >
                      <Zap className="h-5 w-5 mr-2" />
                      Start Free Trial
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
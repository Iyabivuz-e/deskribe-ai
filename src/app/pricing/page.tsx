'use client';



import React, { useEffect, useState } from 'react';
import { Check, Clock, Download, FileText, Headphones, Sparkles, TrendingUp, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import ROICalculator from '@/components/ROICalculator';
import GlobalNavbar from '@/components/GlobalNavbar';
import Footer from '@/components/Footer';

// export const dynamic = 'force-dynamic'

// ------------- Types ------------------

type BillingCycle = 'monthly' | 'yearly';

interface Feature {
  icon: React.ElementType | null;
  text: string;
}

interface Plan {
  name: string;
  price: Record<BillingCycle, number>;
  description: string;
  features: Feature[];
  limitations?: string[];
  popular?: boolean;
}

interface FeatureItemProps {
  icon?: React.ElementType | null;
  text: string;
  included?: boolean;
}

interface PricingCardProps {
  plan: Plan;
  billingCycle: BillingCycle;
  isPopular: boolean;
  isLoading: boolean;
  loadingPlan: string | null;
  onSelect: (planName: string) => void;
}

interface FAQItemProps {
  question: string;
  answer: string;
}

// ------------- Components ------------------

const FeatureItem: React.FC<FeatureItemProps> = ({ icon: Icon, text, included = true }) => (
  <div className="flex items-center gap-3 group">
    <div className={`p-1 rounded-lg ${included ? 'bg-primary/20' : 'bg-muted/30'}`}>
      {included ? (
        <Check className="h-4 w-4 text-primary" />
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

const PricingCard: React.FC<PricingCardProps> = ({ plan, billingCycle, isPopular, isLoading, loadingPlan, onSelect }) => {
  const isThisCardLoading = isLoading && loadingPlan === plan.name;

  return (
  <Card className={`w-full max-w-sm flex flex-col justify-between border ${isPopular ? 'border-primary' : ''}`}>
    <CardContent className="p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="text-xl font-semibold">{plan.name}</div>
        {isPopular && <Badge variant="outline" className="border-primary text-primary">Most Popular</Badge>}
      </div>
      <div className="text-4xl font-bold">
        {plan.price[billingCycle] === 0 ? 'Free' : `$${plan.price[billingCycle]}`}
        {plan.price[billingCycle] !== 0 && <span className="text-sm font-normal text-muted-foreground">/{billingCycle}</span>}
      </div>
      <p className="text-muted-foreground text-sm">{plan.description}</p>
      <div className="flex flex-col gap-4">
        {plan.features.map((feature, i) => (
          <FeatureItem key={i} icon={feature.icon} text={feature.text} />
        ))}
      </div>
      <Button
        onClick={() => {
          console.log('Button clicked for plan:', plan.name);
          onSelect(plan.name);
        }}
        className="w-full mt-4"
        disabled={isThisCardLoading}
      >
        {isThisCardLoading ? 'Processing...' : plan.name === 'Free' ? 'Get Started Free' : 'Start Premium Trial'}
      </Button>
    </CardContent>
  </Card>
  );
};

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => (
  <div className="p-4 border rounded-md shadow-sm">
    <h4 className="font-semibold mb-2">{question}</h4>
    <p className="text-sm text-muted-foreground">{answer}</p>
  </div>
);

// ------------- Main Page ------------------

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { isSignedIn, user } = useUser();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handlePlanSelect = async (planName: string) => {
    console.log('Plan selected:', planName);
    setIsLoading(true);
    setLoadingPlan(planName);

    try {
      if (planName === 'Free') {
        router.push('/sign-up');
        return;
      }

      // Check if user is signed in
      if (!isSignedIn) {
        router.push('/sign-in?redirect_url=' + encodeURIComponent('/pricing'));
        return;
      }

      // Get the correct price ID based on billing cycle
      const priceId = billingCycle === 'monthly'
        ? process.env.NEXT_PUBLIC_STRIPE_PREMIUM_MONTHLY_PRICE_ID
        : process.env.NEXT_PUBLIC_STRIPE_PREMIUM_YEARLY_PRICE_ID;

      console.log('Price ID:', priceId, 'Billing cycle:', billingCycle);

      if (!priceId) {
        throw new Error('Price ID not configured. Please contact support.');
      }

      // Create checkout session
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId,
          billingCycle,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      // Redirect to Stripe checkout
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL received');
      }

    } catch (error) {
      console.error('Checkout error:', error);

      // Show user-friendly error message
      const errorMessage = error instanceof Error ? error.message : 'Something went wrong';
      alert(`Unable to start checkout: ${errorMessage}\n\nPlease try again or contact support if the issue persists.`);

    } finally {
      setIsLoading(false);
      setLoadingPlan(null);
    }
  };

  const plans: Record<string, Plan> = {
    free: {
      name: 'Free',
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for trying out Deskribe AI',
      features: [
        { icon: Zap, text: '5 AI generations per month' },
        { icon: FileText, text: 'Basic invoice line items' },
        { icon: null, text: 'Copy to clipboard' },
        { icon: Headphones, text: 'Email support' },
      ],
      limitations: ['Limited to 5 generations', 'No history tracking', 'Basic support only', 'No export functionality'],
    },
    premium: {
      name: 'Premium',
      price: { monthly: 15, yearly: 119 },
      description: 'For professionals who need unlimited access',
      features: [
        { icon: Sparkles, text: 'Unlimited AI generations' },
        { icon: FileText, text: 'Advanced line item customization' },
        { icon: Clock, text: 'Generation history & saved templates' },
        { icon: Download, text: 'Export to PDF, CSV, Excel' },
        { icon: TrendingUp, text: 'Advanced industry categories' },
        { icon: Zap, text: 'Bulk generation (up to 10 items)' },
        { icon: Headphones, text: 'Priority support & faster processing' },
        { icon: Users, text: 'Team collaboration (coming soon)' },
      ],
      popular: true,
    },
  };

  const faqs: FAQItemProps[] = [
    {
      question: 'Can I change plans anytime?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.',
    },
    {
      question: 'What happens if I exceed my free limit?',
      answer: 'Once you\'ve used your 5 free generations, you\'ll need to upgrade to Premium to continue generating invoice line items.',
    },
    {
      question: 'Is there a money-back guarantee?',
      answer: 'Yes, we offer a 30-day money-back guarantee for all Premium subscriptions. No questions asked.',
    },
    {
      question: 'How does the AI generation work?',
      answer: 'Our AI analyzes your work description and transforms it into professional, client-ready language using advanced GPT-4 technology.',
    },
    {
      question: 'Can I export my generated content?',
      answer: 'Premium users can export their generated line items in multiple formats including PDF, CSV, and plain text for easy integration with invoicing software.',
    },
    {
      question: 'How much time will I save?',
      answer: 'Most users save 3-5 minutes per invoice item. With 10+ items per month, that\'s 30-50 minutes saved monthly - easily worth the $15 subscription.',
    },
    {
      question: 'What industries are supported?',
      answer: 'We support 20+ industries including technology, design, marketing, consulting, legal, finance, and more. Each has specialized optimization for better results.',
    },
  ];

  return (
    <>
      <GlobalNavbar />
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5"></div>
          <div className="max-w-6xl mx-auto px-4 py-20">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-6">
                ✨ Simple, Transparent Pricing
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Choose Your
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Perfect Plan
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Start free and upgrade when you need unlimited power. No hidden fees, cancel anytime.
              </p>
            </div>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center mb-12">
              <div className="flex items-center bg-muted/50 backdrop-blur-sm rounded-xl p-1 border border-border/50">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    billingCycle === 'monthly'
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 relative ${
                    billingCycle === 'yearly'
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Yearly
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                    Save 33%
                  </span>
                </button>
              </div>
            </div>

            {/* Pricing Cards */}
            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto mb-20">
              {Object.values(plans).map(plan => (
                <PricingCard
                  key={plan.name}
                  plan={plan}
                  billingCycle={billingCycle}
                  isPopular={!!plan.popular}
                  onSelect={handlePlanSelect}
                  isLoading={isLoading}
                  loadingPlan={loadingPlan}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ROI Calculator Section */}
        <div className="max-w-6xl mx-auto px-4 py-20 bg-gradient-to-r from-primary/5 to-primary/10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Calculate Your Savings</h2>
            <p className="text-xl text-muted-foreground">See exactly how much time and money you'll save</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <ROICalculator onUpgrade={() => handlePlanSelect(plans.premium.name)} />
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">Everything you need to know about Deskribe AI</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {faqs.map((faq, idx) => (
              <FAQItem key={idx} {...faq} />
            ))}
          </div>
        </div>
      </div>
    <Footer />
    </>
  );
};

export default PricingPage;

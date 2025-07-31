'use client';



import React, { useEffect, useState } from 'react';
import { Check, Clock, Download, FileText, Headphones, Sparkles, TrendingUp, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { useRouter } from 'next/navigation';
import ROICalculator from '@/components/ROICalculator';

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
  onSelect: (planName: string) => void;
}

interface FAQItemProps {
  question: string;
  answer: string;
}

// ------------- Components ------------------

const FeatureItem: React.FC<FeatureItemProps> = ({ icon: Icon, text, included = true }) => (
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

const PricingCard: React.FC<PricingCardProps> = ({ plan, billingCycle, isPopular, isLoading, onSelect }) => (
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
        onClick={() => onSelect(plan.name)}
        className="w-full mt-4"
        disabled={isLoading}
      >
        {isLoading ? 'Loading...' : plan.name === 'Free' ? 'Get Started' : 'Upgrade Now'}
      </Button>
    </CardContent>
  </Card>
);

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
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handlePlanSelect = async (planName: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    if (planName === 'Free') {
      router.push('/sign-up');
    } else {
      alert('Stripe checkout would open here!');
    }
    setIsLoading(false);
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
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Choose Your Plan</h1>
        <p className="text-muted-foreground mt-2">Simple pricing. No hidden fees. Cancel anytime.</p>
      </div>

      <div className="flex items-center justify-center gap-4 mb-8">
        <span className="text-sm font-medium">Monthly</span>
        <Switch checked={billingCycle === 'yearly'} onCheckedChange={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')} />
        <span className="text-sm font-medium">Yearly (save 20%)</span>
      </div>

      <div className="grid gap-6 md:grid-cols-2 justify-center">
        {Object.values(plans).map(plan => (
          <PricingCard
            key={plan.name}
            plan={plan}
            billingCycle={billingCycle}
            isPopular={!!plan.popular}
            onSelect={handlePlanSelect}
            isLoading={isLoading}
          />
        ))}
      </div>

      {/* ROI Calculator Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center mb-6">Calculate Your Savings</h2>
        <div className="max-w-4xl mx-auto">
          <ROICalculator onUpgrade={() => handlePlanSelect(plans.premium.name)} />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center mb-6">Frequently Asked Questions</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} {...faq} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPage;

// lib/plans.ts
import { 
  Zap, 
  FileText, 
  Sparkles, 
  Clock, 
  TrendingUp, 
  Headphones, 
  Download, 
  Users 
} from 'lucide-react';
import { SubscriptionPlan } from '@/types/stripe';

export const STRIPE_PRICE_IDS = {
  PREMIUM_MONTHLY: process.env.NEXT_PUBLIC_STRIPE_PREMIUM_MONTHLY_PRICE_ID!,
  PREMIUM_YEARLY: process.env.NEXT_PUBLIC_STRIPE_PREMIUM_YEARLY_PRICE_ID!,
} as const;

export const SUBSCRIPTION_PLANS: Record<string, SubscriptionPlan> = {
  free: {
    id: 'free',
    name: "Free",
    price: { monthly: 0, yearly: 0 },
    stripePriceIds: {},
    description: "Perfect for trying out Deskribe AI",
    features: [
      { icon: Zap, text: "5 AI generations per month" },
      { icon: FileText, text: "Basic invoice line items" },
      { icon: null, text: "Copy to clipboard" },
      { icon: Headphones, text: "Email support" },
    ],
    limitations: [
      "Limited to 5 generations",
      "No history tracking",
      "Basic support only",
      "No export functionality",
    ],
  },
  premium: {
    id: 'premium',
    name: "Premium",
    price: { monthly: 15, yearly: 119 },
    stripePriceIds: {
      monthly: STRIPE_PRICE_IDS.PREMIUM_MONTHLY,
      yearly: STRIPE_PRICE_IDS.PREMIUM_YEARLY,
    },
    description: "For professionals who need unlimited access",
    features: [
      { icon: Sparkles, text: "Unlimited AI generations" },
      { icon: FileText, text: "Advanced line item customization" },
      { icon: Clock, text: "Generation history & saved templates" },
      { icon: Download, text: "Export to PDF, CSV, Excel" },
      { icon: TrendingUp, text: "Advanced industry categories" },
      { icon: Zap, text: "Bulk generation (up to 10 items)" },
      { icon: Headphones, text: "Priority support & faster processing" },
      { icon: Users, text: "Team collaboration (coming soon)" },
    ],
    popular: true,
  },
};

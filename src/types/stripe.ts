import Stripe from "stripe";

// types/stripe.ts
export interface SubscriptionPlan {
  id: 'free' | 'premium';
  name: string;
  price: {
    monthly: number;
    yearly: number;
  };
  stripePriceIds: {
    monthly?: string;
    yearly?: string;
  };
  description: string;
  features: Array<{
    icon: any;
    text: string;
  }>;
  limitations?: string[];
  popular?: boolean;
}

export interface CheckoutSessionRequest {
  priceId: string;
  successUrl?: string;
  cancelUrl?: string;
}

export interface StriprSubscriptionStatus {
  isActive: boolean;
  currentPeriodEnd?: Date;
  cancelAtPeriodEnd?: boolean;
  status?: Stripe.Subscription.Status;
}

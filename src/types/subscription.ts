// types/subscription.ts
export type SubscriptionStatus = 'free' | 'premium' | 'cancelled';

export interface UserProfile {
  id: string;
  clerk_user_id: string;
  email: string;
  subscription_status: SubscriptionStatus;
  stripe_customer_id?: string;
  free_generations_used: number;
  created_at: Date;
  updated_at: Date;
}

export interface GenerationResult {
  description: string;
  remaining: number;
  isPremium: boolean;
  usedGenerations: number;
}
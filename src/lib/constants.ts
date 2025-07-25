// lib/constants.ts
export const SUBSCRIPTION_LIMITS = {
  FREE_MONTHLY_LIMIT: 3,
  PREMIUM_MONTHLY_LIMIT: -1, // unlimited
} as const;

export const SUBSCRIPTION_STATUS = {
  FREE: 'free',
  PREMIUM: 'premium',
  CANCELLED: 'cancelled',
} as const;


// Utility functions
export const isUserPremium = (subscriptionStatus?: string): boolean => {
  return subscriptionStatus === SUBSCRIPTION_STATUS.PREMIUM;
};

export const calculateRemaining = (used: number, isPremium: boolean): number | string => {
  if (isPremium) return "Unlimited";
  return Math.max(0, SUBSCRIPTION_LIMITS.FREE_MONTHLY_LIMIT - used);
};

export const canUserGenerate = (used: number, isPremium: boolean): boolean => {
  if (isPremium) return true;
  return used < SUBSCRIPTION_LIMITS.FREE_MONTHLY_LIMIT;
};
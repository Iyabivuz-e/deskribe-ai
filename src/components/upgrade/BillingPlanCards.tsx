"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge, Check, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
// import { useUserProfile } from '@/hooks/useUserProfile';
import { SUBSCRIPTION_PLANS, STRIPE_PRICE_IDS } from '@/lib/plans';
import { useUserProfile } from '@/hooks/useUserProfile';

export default function BillingPlanCards() {
    const [isUpgrading, setIsUpgrading] = useState(false);
    const [isManaging, setIsManaging] = useState(false);
    const [billingCycle, setBillingCycle] = useState('monthly');
    const { userProfile, loading } = useUserProfile();
    
    const isPremium = userProfile?.subscription_status === 'premium';
    const isFree = !isPremium;
    
    // Get pricing based on billing cycle
    const premiumPrice = billingCycle === 'monthly' ? 15 : 119;
    const yearlyDiscount = billingCycle === 'yearly' ? Math.round(((15 * 12 - 119) / (15 * 12)) * 100) : 0;

    // Handle upgrade to premium
    const handleUpgrade = async () => {
        if (!userProfile) {
            alert("Please sign in to upgrade");
            return;
        }

        if (isPremium) {
            alert("You're already on the Premium plan!");
            return;
        }

        setIsUpgrading(true);
        try {
            const priceId = billingCycle === 'monthly'
                ? STRIPE_PRICE_IDS.PREMIUM_MONTHLY
                : STRIPE_PRICE_IDS.PREMIUM_YEARLY;

            const response = await fetch('/api/create-checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    priceId: priceId,
                    billingCycle: billingCycle,
                    successUrl: `${window.location.origin}/dashboard?upgrade=success`,
                    cancelUrl: `${window.location.origin}/pricing?upgrade=cancelled`,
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
        } catch (error: any) {
            console.error('Upgrade error:', error);
            alert(error.message || 'Failed to start upgrade process. Please try again.');
        } finally {
            setIsUpgrading(false);
        }
    };

    // Handle manage subscription (customer portal)
    const handleManageSubscription = async () => {
        if (!userProfile?.stripe_customer_id) {
            alert("No subscription found to manage");
            return;
        }

        setIsManaging(true);
        try {
            const response = await fetch('/api/manage-subscription', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: 'get_billing_portal'
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to open customer portal');
            }

            // Redirect to Stripe customer portal
            if (data.url) {
                window.location.href = data.url;
            } else {
                throw new Error('No portal URL received');
            }
        } catch (error:any) {
            console.error('Manage subscription error:', error);
            alert(error.message || 'Failed to open subscription management. Please try again.');
        } finally {
            setIsManaging(false);
        }
    };

    // Handle subscription cancellation
    const handleCancelSubscription = async () => {
        if (!confirm('Are you sure you want to cancel your subscription? You will retain access until the end of your billing period.')) {
            return;
        }

        setIsManaging(true);
        try {
            const response = await fetch('/api/manage-subscription', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: 'cancel'
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to cancel subscription');
            }

            alert(data.message || 'Subscription cancelled successfully');
            // Refresh the page to update the UI
            window.location.reload();
        } catch (error: any) {
            console.error('Cancel subscription error:', error);
            alert(error.message || 'Failed to cancel subscription. Please try again.');
        } finally {
            setIsManaging(false);
        }
    };

    // Show loading state while user profile is being fetched
    if (loading) {
        return (
            <div className="flex items-center bg-muted rounded-lg p-1 gap-6 animate-pulse">
                <div className="h-80 bg-gray-200 rounded-lg"></div>
                <div className="h-80 bg-gray-200 rounded-lg"></div>
            </div>
        );
    }

    return (
        <>
            {/* Billing Cycle Toggle */}
            <div className="col-span-full flex justify-center mb-8">
                <div className="flex items-center bg-muted rounded-lg p-1">
                    <button
                        onClick={() => setBillingCycle('monthly')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                            billingCycle === 'monthly'
                                ? 'bg-background text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        Monthly
                    </button>
                    <button
                        onClick={() => setBillingCycle('yearly')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all relative ${
                            billingCycle === 'yearly'
                                ? 'bg-background text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        Yearly
                        {billingCycle === 'yearly' && (
                            <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs px-1 rounded">
                                Save {yearlyDiscount}%
                            </span>
                        )}
                    </button>
                </div>
            </div>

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
                            <Check className="h-4 w-4 text-primary" />
                            5 AI generations per month
                        </li>
                        <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary" />
                            Basic invoice line items
                        </li>
                        <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary" />
                            Copy to clipboard
                        </li>
                    </ul>
                    <Button 
                        variant="outline" 
                        className="w-full" 
                        disabled={isFree}
                    >
                        {isFree ? 'Current Plan' : 'Downgrade'}
                    </Button>
                </CardContent>
            </Card>

            {/* Premium Plan */}
            <Card className="relative border-2 border-primary">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-3 py-1">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Recommended
                    </Badge>
                </div>
                <CardHeader>
                    <CardTitle className="text-xl">Premium Plan</CardTitle>
                    <div className="text-3xl font-bold">
                        ${premiumPrice}
                        <span className="text-sm font-normal text-muted-foreground">
                            /{billingCycle === 'monthly' ? 'month' : 'yearly'}
                        </span>
                        {billingCycle === 'yearly' && (
                            <div className="text-sm text-primary font-normal">
                                Billed $119 yearly
                            </div>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <ul className="space-y-2">
                        <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary" />
                            Unlimited AI generations
                        </li>
                        <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary" />
                            Advanced customization
                        </li>
                        <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary" />
                            Generation history & templates
                        </li>
                        <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary" />
                            Priority support
                        </li>
                        <li className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary" />
                            Export to multiple formats
                        </li>
                    </ul>
                    
                    {/* Show different buttons based on subscription status */}
                    {isPremium ? (
                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={handleManageSubscription}
                            disabled={isManaging}
                        >
                            {isManaging ? (
                                <>
                                    <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                                    Loading...
                                </>
                            ) : (
                                'Manage Subscription'
                            )}
                        </Button>
                    ) : (
                        <Button
                            className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground"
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
                    )}
                </CardContent>
            </Card>
        </>
    )
}
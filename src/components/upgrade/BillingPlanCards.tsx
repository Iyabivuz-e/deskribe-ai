"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge, Check, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';

export default function BillingPlanCards() {
    const [isUpgrading, setIsUpgrading] = useState(false);

    // Handle upgrade if not premium.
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
    return (
        <>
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
        </>
    )
}

"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Check, Sparkles } from 'lucide-react'
import { Button } from '../ui/button'

export default function UpgradeSection() {
      const [isUpgrading, setIsUpgrading] = useState(false);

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
            <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
                <CardHeader>
                    <CardTitle>Upgrade to Premium</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <h4 className="font-semibold mb-2">
                                Premium Features:
                            </h4>
                            <ul className="space-y-1 text-sm">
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
                                    Generation history
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-primary" />
                                    Priority support
                                </li>
                            </ul>
                        </div>
                        <div className="flex flex-col justify-center">
                            <div className="text-center mb-4">
                                <span className="text-3xl font-bold">$19</span>
                                <span className="text-muted-foreground">
                                    /month
                                </span>
                            </div>
                            <Button
                                className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground"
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
                                        <Sparkles className="h-4 w-4 mr-2" />
                                        Upgrade Now
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

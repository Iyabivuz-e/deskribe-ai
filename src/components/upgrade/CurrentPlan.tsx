"use client"
import { useUserProfile } from '@/hooks/useUserProfile'
import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge, Sparkles } from 'lucide-react'
import { Button } from '../ui/button'
import { isUserPremium } from '@/lib/constants'


export default function CurrentPlan() {
    const { userProfile } = useUserProfile()
    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Current Plan</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold">
                                {isUserPremium(userProfile?.subscription_status) ? "Premium Plan" : "Free Plan"}
                            </h3>
                            <p className="text-muted-foreground">
                                {isUserPremium(userProfile?.subscription_status)
                                    ? "Unlimited generations and premium features"
                                    : "3 generations per month"}
                            </p>
                        </div>
                        {isUserPremium(userProfile?.subscription_status) ? (
                            <Badge className="bg-gradient-to-r from-indigo-500 to-purple-600">
                                <Sparkles className="h-3 w-3 mr-1" /> Premium
                            </Badge>
                        ) : (
                            // <Badge variant="outline">Free</Badge>
                            <Button variant="outline">Free</Button>

                        )}
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

"use client"
// import { useUserProfile } from '@/hooks/useUserProfile'
import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge, Sparkles } from 'lucide-react'
import { Button } from '../ui/button'
import { isUserPremium } from '@/lib/constants'
import { useUserProfile } from '@/hooks/useUserProfile'


export default function CurrentPlan() {
    const { userProfile } = useUserProfile()
    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Current Plan</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between max-md:flex-col max-md:gap-4">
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
                            <div className="flex items-center space-x-2 max-sm:flex-col max-sm:gap-2">
                                <Button className="bg-gradient-to-r from-indigo-500 to-purple-600">
                                    Premium
                                    {/* <Button variant="outline">Cancel Subscription</Button> */}

                                </Button>
                                <Button variant="destructive">Cancel Subscription</Button>

                            </div>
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

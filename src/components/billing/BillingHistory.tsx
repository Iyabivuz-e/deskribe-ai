"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from 'lucide-react'
import { useUserProfile } from '@/hooks/useUserProfile'
// import { useUserProfile } from '@/hooks/useUserProfile'

export default function BillingHistory() {
    const { userProfile } = useUserProfile()
    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Billing History</CardTitle>
                </CardHeader>
                <CardContent>
                    {userProfile?.subscriprion_status === "premium" ? (
                        <div className="space-y-3">
                            <div className="flex justify-between items-center py-2 border-b">
                                <div>
                                    <p className="font-medium">Premium Plan</p>
                                    <p className="text-sm text-muted-foreground">
                                        Dec 1, 2024
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium">$19.00</p>
                                    <Badge className="text-xs">
                                        Paid
                                    </Badge>
                                </div>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b">
                                <div>
                                    <p className="font-medium">Premium Plan</p>
                                    <p className="text-sm text-muted-foreground">
                                        Nov 1, 2024
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium">$19.00</p>
                                    <Badge className="text-xs">
                                        Paid
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <p className="text-muted-foreground">
                            No billing history available. Upgrade to Premium to
                            see your billing history.
                        </p>
                    )}
                </CardContent>
            </Card>
        </>
    )
}

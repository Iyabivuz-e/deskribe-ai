"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { useUserProfile } from '@/hooks/useUserProfile'

export default function UsageStats() {

    const {userProfile} = useUserProfile()
    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Usage Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                            <div className="text-2xl font-bold">
                                {userProfile?.free_generations_used}
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Generations Used
                            </div>
                        </div>
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                            <div className="text-2xl font-bold">
                                {3 - userProfile?.free_generations_used}
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Remaining
                            </div>
                        </div>
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                            <div className="text-2xl font-bold">
                                {3}
                            </div>
                            <div className="text-sm text-muted-foreground">
                                Monthly Limit
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
// import { useUserProfile } from '@/hooks/useUserProfile'
import { SUBSCRIPTION_LIMITS, isUserPremium, calculateRemaining } from '@/lib/constants'
import { Badge } from '../ui/badge'
import { Crown, Zap } from 'lucide-react'
import { useUserProfile } from '@/hooks/useUserProfile'

export default function UsageStats() {
    const { userProfile } = useUserProfile()
    const isPremium = isUserPremium(userProfile?.subscription_status)
    const generationsUsed = userProfile?.free_generations_used || 0
    const monthlyLimit = SUBSCRIPTION_LIMITS.FREE_MONTHLY_LIMIT
    const remaining = calculateRemaining(generationsUsed, isPremium)
    
    const usagePercent = isPremium ? 0 : Math.min(100, (generationsUsed / monthlyLimit) * 100)

    const getUsageColor = () => {
        if (isPremium) return 'text-green-600 dark:text-green-400'
        if (usagePercent >= 100) return 'text-red-600 dark:text-red-400'
        if (usagePercent >= 80) return 'text-orange-600 dark:text-orange-400'
        return 'text-primary'
    }

    return (
        <Card className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-60"></div>
            
            <CardHeader className="relative">
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                        {isPremium ? (
                            <Crown className="h-5 w-5 text-green-600" />
                        ) : (
                            <Zap className="h-5 w-5 text-primary" />
                        )}
                        Usage Statistics
                    </CardTitle>
                    <Badge 
                        className={isPremium 
                            ? "bg-gradient-to-r from-green-500/10 to-emerald-500/10 text-green-600 border-green-500/20" 
                            : "bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 border-blue-200/20"
                        }
                    >
                        {isPremium ? "Premium" : "Free Plan"}
                    </Badge>
                </div>
            </CardHeader>
            
            <CardContent className="relative">
                <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-muted/30 rounded-lg border border-border/30">
                        <div className={`text-2xl font-bold ${getUsageColor()}`}>
                            {isPremium ? "∞" : generationsUsed}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            Generations Used
                        </div>
                    </div>
                    <div className="text-center p-4 bg-muted/30 rounded-lg border border-border/30">
                        <div className={`text-2xl font-bold ${getUsageColor()}`}>
                            {isPremium ? "∞" : remaining}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            Remaining
                        </div>
                    </div>
                    <div className="text-center p-4 bg-muted/30 rounded-lg border border-border/30">
                        <div className="text-2xl font-bold text-muted-foreground">
                            {isPremium ? "∞" : monthlyLimit}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            Monthly Limit
                        </div>
                    </div>
                </div>

                {!isPremium && (
                    <div className="mt-6 space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Usage Progress</span>
                            <span className={`font-semibold ${getUsageColor()}`}>
                                {generationsUsed}/{monthlyLimit} ({Math.round(usagePercent)}%)
                            </span>
                        </div>
                        <div className="w-full bg-muted/50 rounded-full h-3 overflow-hidden">
                            <div 
                                className={`h-3 rounded-full transition-all duration-500 ${
                                    usagePercent >= 100 ? 'bg-red-500' :
                                    usagePercent >= 80 ? 'bg-orange-500' : 'bg-primary'
                                }`}
                                style={{ width: `${Math.min(100, usagePercent)}%` }}
                            />
                        </div>
                        <div className={`text-center text-sm p-3 rounded-lg border ${
                            usagePercent >= 100 
                                ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800/30 text-red-600 dark:text-red-400'
                                : usagePercent >= 80
                                ? 'bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800/30 text-orange-600 dark:text-orange-400'
                                : 'bg-primary/5 border-primary/20 text-primary'
                        }`}>
                            {usagePercent >= 100 
                                ? "You've reached your free limit! Upgrade to continue using generation features."
                                : usagePercent >= 80
                                ? "You're nearing your monthly limit. Consider upgrading for unlimited access."
                                : `You have ${remaining} generations left this month. Keep creating!`}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}

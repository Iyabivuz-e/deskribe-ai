"use client"
import React from 'react'
import { Card, CardContent } from '../ui/card'
import { ArrowRight, Crown, Sparkles } from 'lucide-react'
import { Button } from '../ui/button'

export default function UpgradePremiumFooter({ isUpgrading, handleUpgrade }: {
    isUpgrading: boolean
    handleUpgrade: () => void}) {
    return (
        <div className='flex flex-col gap-2'>
            <p>Upgrade to premium for more features!</p>
            <Card className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-purple-500/10 border border-primary/20 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
                <CardContent className="relative p-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="text-center md:text-left">
                            <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                                <Crown className="h-5 w-5 text-primary" />
                                <h3 className="text-xl font-semibold">Upgrade to Premium</h3>
                            </div>
                            <p className="text-muted-foreground">
                                Get unlimited generations, priority support, and advanced features
                            </p>
                        </div>
                        <Button
                            size="lg"
                            className="group relative px-8 py-4 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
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
                                    Upgrade Now
                                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-primary/30 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

"use client"
import React from 'react'
import UsageTracker from './UsageTracker'
import { useUserProfile } from '@/hooks/useUserProfile'
// import { useUserProfile } from '@/hooks/useUserProfile'

export default function DashboardHero() {
    const { user, userProfile } = useUserProfile()
    
    // Consistent premium detection
    const isPremium = userProfile?.subscription_status === "premium"

    return (
        <div className="p-6 md:p-8">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <div className="relative overflow-hidden">
                    {/* Animated background gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 animate-pulse" />

                    {/* Floating particles/dots animation */}
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 left-1/4 w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                        <div className="absolute top-8 right-1/3 w-1 h-1 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
                        <div className="absolute bottom-6 left-1/2 w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '2s' }} />
                    </div>

                    <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-6 rounded-2xl border bg-card/50 backdrop-blur-sm">
                        <div className="space-y-3 flex-1">
                            {/* Enhanced greeting with time-based message */}
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                                    <span className="text-xl">👋</span>
                                </div>
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent animate-gradient">
                                        Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, {user?.fullName || 'User'}!
                                    </h1>
                                    <p className="text-sm text-muted-foreground mt-1">Ready to create something amazing today?</p>
                                </div>
                            </div>

                            {/* Enhanced user info with stats */}
                            <div className="flex flex-wrap items-center gap-3">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                    </svg>
                                    <span className="text-sm">{user?.primaryEmailAddress?.emailAddress}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all duration-300 ${!isPremium
                                        ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 border border-blue-200/20'
                                        : 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10 text-yellow-600 border border-yellow-200/20'
                                        }`}>
                                        {!isPremium ? '⚡ Free Plan' : '👑 Premium'}
                                    </span>

                                    {/* Member since badge */}
                                    <span className="text-xs px-2 py-1 bg-muted/50 text-muted-foreground rounded-full">
                                        Member since {new Date().getFullYear()}
                                    </span>
                                </div>
                            </div>

                            {/* Quick stats row */}
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                    <span>Active</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                    <span>
                                        {isPremium 
                                            ? "Unlimited generations" 
                                            : `${userProfile?.free_generations_used || 0} generations used`
                                        }
                                    </span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>Last active: Today</span>
                                </div>
                            </div>
                        </div>

                        {/* Enhanced right side with usage tracker and quick actions */}
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            {/* Usage tracker with DYNAMIC premium status */}
                            <div className="relative">
                                <UsageTracker
                                    isPremium={isPremium}
                                    usedGenerations={userProfile?.free_generations_used || 0}
                                    maxGenerations={3}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Subtle bottom border with gradient */}
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
                </div>

                <style jsx>{`
                    @keyframes gradient {
                        0%, 100% { background-position: 0% 50%; }
                        50% { background-position: 100% 50%; }
                    }
                    .animate-gradient {
                        background-size: 200% 200%;
                        animation: gradient 3s ease infinite;
                    }
                `}</style>
            </div>
        </div>
    )
}
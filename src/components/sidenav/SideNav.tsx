"use client"

import { Sparkles } from 'lucide-react'
import React from 'react'
import { Button } from '../ui/button'
import { Separator } from '../ui/separator'
import { CreditCard, Home, LogOut, Settings, X, TrendingUp } from "lucide-react";
import { useClerk } from '@clerk/nextjs'

const SideBarNav = ({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen, isCollapsed, setIsCollapsed }) => {
    const { signOut } = useClerk();

    return (
        <div
            className={`
                fixed top-0 left-0 h-screen z-50 
                flex flex-col bg-card/50 backdrop-blur-xl border-r border-border/50
                transform transition-all duration-300 ease-in-out
                shadow-2xl md:shadow-none
                ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
                md:translate-x-0
                ${isCollapsed ? "md:w-20" : "md:w-72"}
                w-72
            `}
        >
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>

            {/* Main content container with flex-1 to push logout to bottom */}
            <div className="relative z-10 flex flex-col h-full">
                {/* Top section with logo and navigation */}
                <div className="flex-1 p-6">
                    {/* Logo Section */}
                    <div className={`flex items-center mb-8 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
                        {!isCollapsed && (
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                                        <Sparkles className="h-5 w-5 text-white" />
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/50 to-primary/30 rounded-2xl blur opacity-60"></div>
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                                        Deskribe AI
                                    </h1>
                                    <p className="text-xs text-muted-foreground">Dashboard</p>
                                </div>
                            </div>
                        )}

                        {isCollapsed && (
                            <div className="relative">
                                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                                    <Sparkles className="h-5 w-5 text-white" />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/50 to-primary/30 rounded-2xl blur opacity-60"></div>
                            </div>
                        )}

                        {/* Close button only shows on mobile */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className={`hover:bg-muted/50 rounded-xl md:hidden ${isCollapsed ? 'hidden' : ''}`}
                            onClick={() => setSidebarOpen(false)}
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* Navigation */}
                    <nav className="space-y-2">
                        {[
                            { id: "generator", label: "Dashboard", icon: Home, accent: "from-blue-500/20 to-blue-600/20" },
                            { id: "upgrade", label: "Upgrade Plan", icon: TrendingUp, accent: "from-purple-500/20 to-purple-600/20" },
                            { id: "billing", label: "Billing", icon: CreditCard, accent: "from-green-500/20 to-green-600/20" },
                            { id: "settings", label: "Settings", icon: Settings, accent: "from-orange-500/20 to-orange-600/20" },
                        ].map((item) => (
                            <div key={item.id} className="relative group">
                                <Button
                                    variant={activeTab === item.id ? "secondary" : "ghost"}
                                    className={`
                                        w-full ${isCollapsed ? 'justify-center px-0' : 'justify-start px-4'} h-12 rounded-xl font-medium transition-all duration-300
                                        ${activeTab === item.id
                                            ? "bg-primary/10 text-primary border border-primary/20 shadow-lg"
                                            : "hover:bg-muted/50 hover:translate-x-1"
                                        }
                                    `}
                                    onClick={() => {
                                        setActiveTab(item.id);
                                        // Close sidebar on mobile after selection
                                        if (window.innerWidth < 768) {
                                            setSidebarOpen(false);
                                        }
                                    }}
                                >
                                    <div className={`flex items-center ${isCollapsed ? '' : 'gap-3'}`}>
                                        <div className={`p-1.5 rounded-lg bg-gradient-to-br ${item.accent}`}>
                                            <item.icon className="h-4 w-4" />
                                        </div>
                                        {!isCollapsed && <span>{item.label}</span>}
                                    </div>
                                </Button>

                                {/* Tooltip for collapsed state */}
                                {isCollapsed && (
                                    <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 border shadow-md">
                                        {item.label}
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Bottom section with logout - always at bottom */}
                <div className="p-6 pt-0">
                    <Separator className="mb-6 bg-border/50" />
                    
                    {/* Logout */}
                    <div className="relative group">
                        <Button
                            onClick={() => signOut({ redirectUrl: "/" })}
                            variant="ghost"
                            className={`
                                w-full ${isCollapsed ? 'justify-center px-0' : 'justify-start px-4'} h-12 rounded-xl font-medium text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all duration-300
                            `}
                        >
                            <div className={`flex items-center ${isCollapsed ? '' : 'gap-3'}`}>
                                <div className="p-1.5 rounded-lg bg-gradient-to-br from-red-500/20 to-red-600/20">
                                    <LogOut className="h-4 w-4" />
                                </div>
                                {!isCollapsed && <span>Logout</span>}
                            </div>
                        </Button>

                        {/* Tooltip for collapsed state */}
                        {isCollapsed && (
                            <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 border shadow-md">
                                Logout
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SideBarNav;
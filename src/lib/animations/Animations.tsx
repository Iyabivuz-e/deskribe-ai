"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const CardSkeleton = () => (
  <Card className="animate-pulse">
    <CardHeader>
      <div className="h-6 w-48 bg-muted/50 rounded-lg"></div>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="h-32 bg-muted/30 rounded-lg"></div>
      <div className="space-y-2">
        <div className="h-4 w-full bg-muted/30 rounded"></div>
        <div className="h-4 w-3/4 bg-muted/30 rounded"></div>
      </div>
    </CardContent>
  </Card>
);

// Animated Background Component
export const AnimatedBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/10 to-primary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
  </div>
);

export const DashboardSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="flex justify-between items-center">
      <div className="space-y-2">
        <div className="h-8 w-64 bg-muted/50 rounded-lg"></div>
        <div className="h-4 w-48 bg-muted/30 rounded-lg"></div>
      </div>
      <div className="h-10 w-32 bg-muted/50 rounded-lg"></div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-32 bg-muted/30 rounded-xl"></div>
      ))}
    </div>
    <div className="h-96 bg-muted/30 rounded-xl"></div>
  </div>
);


//Homepage Skeleton
// Loading Skeleton Component
export const LoadingSkeleton = () => (
  <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center">
    <div className="flex flex-col items-center space-y-4">
      <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      <div className="text-sm text-muted-foreground animate-pulse">Loading...</div>
    </div>
  </div>
);

import { ReactNode } from "react";
// Feature Card with Hover Effects
export const FeatureCard = ({ icon, title, description }: { icon: ReactNode; title: string; description: string; }) => (
  <Card className="group relative overflow-hidden bg-card/30 backdrop-blur-xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <CardContent className="relative p-8 flex flex-col items-center text-center">
      <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </CardContent>
  </Card>
);

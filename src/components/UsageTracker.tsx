'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  Info,
  Zap,
  Crown,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

type UsageTrackerProps = {
  usedGenerations: number;
  maxGenerations: number;
  isPremium?: boolean;
  onUpgradeClick?: () => void;
};

export default function UsageTracker({
  usedGenerations = 0,
  maxGenerations = 4,
  isPremium = false,
  onUpgradeClick,
}: UsageTrackerProps) {
  const remaining = Math.max(0, maxGenerations - usedGenerations);
  const usagePercent =
    maxGenerations > 0
      ? Math.min((usedGenerations / maxGenerations) * 100, 100)
      : 0;

  const getUsageColor = () => {
    if (isPremium) return 'text-green-600 dark:text-green-400';
    if (usagePercent >= 100) return 'text-red-600 dark:text-red-400';
    if (usagePercent >= 80) return 'text-orange-600 dark:text-orange-400';
    return 'text-primary';
  };

  const getProgressColor = () => {
    if (usagePercent >= 100) return 'bg-red-500';
    if (usagePercent >= 80) return 'bg-orange-500';
    return 'bg-primary';
  };

  return (
    <Card className="container relative overflow-hidden bg-card/30 backdrop-blur-xl border border-border/50 hover:border-primary/30 transition-all duration-500 shadow-lg hover:shadow-2xl max-w-sm w-full">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-60"></div>

      <CardContent className="relative p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-xl bg-gradient-to-br ${
                isPremium
                  ? 'from-green-500/20 to-emerald-500/20'
                  : 'from-primary/20 to-primary/10'
              }`}
            >
              {isPremium ? (
                <Crown className="h-5 w-5 text-green-600 dark:text-green-400" />
              ) : (
                <Zap className="h-5 w-5 text-primary" />
              )}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Usage Tracker
              </h3>
              <p className="text-xs text-muted-foreground">Monthly limit</p>
            </div>
          </div>

          {isPremium ? (
            <Badge className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 text-green-600 dark:text-green-400 border-green-500/20 hover:bg-green-500/20">
              <Crown className="h-3 w-3 mr-1" />
              Premium
            </Badge>
          ) : (
            <Badge variant="outline" className="bg-muted/30 backdrop-blur-sm">
              Free Plan
            </Badge>
          )}
        </div>

        {/* Free Plan View */}
        {!isPremium && (
          <div className="space-y-4">
            {/* Progress Bar */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className={`font-semibold ${getUsageColor()}`}>
                  {Math.round(usagePercent)}%
                </span>
              </div>
              <div className="relative">
                <Progress value={usagePercent} className="h-3 bg-muted/30" />
                <div
                  className={`absolute top-0 left-0 h-3 rounded-full transition-all duration-500 ${getProgressColor()}`}
                  style={{ width: `${Math.min(usagePercent, 100)}%` }}
                ></div>
              </div>
            </div>

            {/* Usage Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-muted/20 rounded-xl border border-border/30">
                <div className={`text-2xl font-bold ${getUsageColor()}`}>
                  {remaining}
                </div>
                <div className="text-xs text-muted-foreground">Remaining</div>
              </div>
              <div className="text-center p-3 bg-muted/20 rounded-xl border border-border/30">
                <div className="text-2xl font-bold text-muted-foreground">
                  {maxGenerations}
                </div>
                <div className="text-xs text-muted-foreground">Total</div>
              </div>
            </div>

            {/* Status Message */}
            <div
              className={`p-3 rounded-xl border ${
                remaining === 0
                  ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800/30'
                  : remaining <= 1
                  ? 'bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800/30'
                  : 'bg-primary/5 border-primary/20'
              }`}
            >
              <div className="flex items-center gap-2 text-sm">
                {remaining === 0 ? (
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                ) : remaining <= 1 ? (
                  <Info className="h-4 w-4 text-orange-500" />
                ) : (
                  <CheckCircle className="h-4 w-4 text-primary" />
                )}
                <span
                  className={
                    remaining === 0
                      ? 'text-red-600 dark:text-red-400'
                      : remaining <= 1
                      ? 'text-orange-600 dark:text-orange-400'
                      : 'text-primary'
                  }
                >
                  {remaining === 0
                    ? "You've reached your free limit!"
                    : remaining === 1
                    ? 'Last generation remaining'
                    : `${remaining} of ${maxGenerations} generations left`}
                </span>
              </div>
            </div>

            {/* Upgrade Button */}
            <Button
              variant={remaining === 0 ? 'default' : 'outline'}
              size="sm"
              className={`w-full transition-all duration-300 ${
                remaining === 0
                  ? 'bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground shadow-lg hover:shadow-xl hover:scale-[1.02]'
                  : 'bg-background/50 backdrop-blur-sm hover:bg-primary/10 hover:border-primary/50'
              }`}
              onClick={onUpgradeClick}
              disabled={isPremium}
            >
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                <span>
                  {remaining === 0 ? 'Upgrade Now' : 'Upgrade to Premium'}
                </span>
              </div>
            </Button>
          </div>
        )}

        {/* Premium View */}
        {isPremium && (
          <div className="space-y-4">
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-400/20">
              <CheckCircle className="mx-auto mb-2 text-green-600 dark:text-green-400 h-6 w-6" />
              <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                Unlimited generations available!
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Enjoy full access to all features with your premium plan.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

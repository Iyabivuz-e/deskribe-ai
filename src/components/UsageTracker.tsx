"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

interface UsageTrackerProps {
  isPremium?: boolean;
  usedGenerations?: number;
  maxGenerations?: number;
  onUpgradeClick?: () => void;
}

export default function UsageTracker({
  isPremium = false,
  usedGenerations = 0,
  maxGenerations = 3,
  onUpgradeClick = () => {},
}: UsageTrackerProps) {
  const remainingGenerations = maxGenerations - usedGenerations;
  const usagePercentage = (usedGenerations / maxGenerations) * 100;

  return (
    <Card className="bg-background p-4 shadow-md border rounded-lg w-full max-w-sm">
      <div className="flex flex-col space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="font-medium text-sm">Usage Status</h3>
          {isPremium ? (
            <Badge className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
              <Sparkles className="h-3 w-3 mr-1" /> Premium
            </Badge>
          ) : (
            <Badge variant="outline" className="text-muted-foreground">
              Free Plan
            </Badge>
          )}
        </div>

        {isPremium ? (
          <div className="flex items-center space-x-2">
            <div className="flex-1">
              <p className="text-sm font-medium">Unlimited Access</p>
              <p className="text-xs text-muted-foreground">
                Generate as many line items as you need
              </p>
            </div>
            <Sparkles className="h-5 w-5 text-indigo-500" />
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium">
                {remainingGenerations} of {maxGenerations} generations left
              </p>
              <span className="text-xs text-muted-foreground">
                {usagePercentage.toFixed(0)}% used
              </span>
            </div>

            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full"
                style={{ width: `${usagePercentage}%` }}
              />
            </div>

            <Button
              onClick={onUpgradeClick}
              className="w-full mt-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white"
              size="sm"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Upgrade to Premium
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}

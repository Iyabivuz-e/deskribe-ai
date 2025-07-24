'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Info } from 'lucide-react'

type UsageTrackerProps = {
  usedGenerations: number
  maxGenerations: number
  isPremium?: boolean
  onUpgradeClick?: () => void
}

export default function UsageTracker({
  usedGenerations = 0,
  maxGenerations = 4,
  isPremium = false,
  onUpgradeClick,
}: UsageTrackerProps) {
  const remaining = Math.max(0, maxGenerations - usedGenerations)
  const usagePercent =
    maxGenerations > 0
      ? Math.min((usedGenerations / maxGenerations) * 100, 100)
      : 0

  return (
    <div className="p-4 rounded-lg border bg-white dark:bg-slate-900 max-w-sm w-full space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">Usage Tracker</h3>
        {isPremium ? (
          <Badge variant="secondary">Premium</Badge>
        ) : (
          <Badge variant="outline">Free</Badge>
        )}
      </div>

      {!isPremium && (
        <>
          <Progress value={usagePercent} />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>
              {remaining} of {maxGenerations} generations left
            </span>
            <span title="Monthly limit based on your current plan.">
              {Math.round(usagePercent)}% used
            </span>
          </div>

          {remaining === 0 && (
            <p className="text-sm text-destructive">
              You've reached your free limit!
            </p>
          )}

          <Button
            variant="default"
            size="sm"
            className="w-full"
            onClick={onUpgradeClick}
            disabled={isPremium || remaining > 0}
          >
            Upgrade to Premium
          </Button>
        </>
      )}

      {isPremium && (
        <p className="text-sm text-green-600 dark:text-green-400">
          Unlimited generations available on Premium 🚀
        </p>
      )}
    </div>
  )
}

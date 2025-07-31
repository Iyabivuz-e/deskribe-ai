"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator, Clock, DollarSign, TrendingUp } from "lucide-react";

interface ROICalculatorProps {
  onUpgrade?: () => void;
}

export default function ROICalculator({ onUpgrade }: ROICalculatorProps) {
  const [invoicesPerMonth, setInvoicesPerMonth] = useState(10);
  const [minutesPerItem, setMinutesPerItem] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(75);

  const calculateSavings = () => {
    const timePerItemMinutes = minutesPerItem;
    const timeSavedPerItem = Math.max(0, timePerItemMinutes - 1); // Assume 1 minute with AI
    const totalTimeSavedHours = (invoicesPerMonth * timeSavedPerItem) / 60;
    const monthlySavings = totalTimeSavedHours * hourlyRate;
    const yearlySavings = monthlySavings * 12;
    const premiumCost = 15; // Monthly premium cost
    const netMonthlySavings = monthlySavings - premiumCost;
    const netYearlySavings = yearlySavings - (premiumCost * 12);
    const roi = monthlySavings > 0 ? ((netMonthlySavings / premiumCost) * 100) : 0;

    return {
      monthlySavings: Math.round(monthlySavings),
      yearlySavings: Math.round(yearlySavings),
      netMonthlySavings: Math.round(netMonthlySavings),
      netYearlySavings: Math.round(netYearlySavings),
      roi: Math.round(roi),
      timeSavedHours: Math.round(totalTimeSavedHours * 10) / 10
    };
  };

  const savings = calculateSavings();

  return (
    <Card className="w-full bg-gradient-to-br from-green-50/50 to-blue-50/50 dark:from-green-950/20 dark:to-blue-950/20 border-green-200 dark:border-green-800">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-green-700 dark:text-green-300">
          <Calculator className="h-5 w-5" />
          ROI Calculator
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          See how much time and money you'll save with Premium
        </p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="invoices">Invoice items per month</Label>
            <Input
              id="invoices"
              type="number"
              value={invoicesPerMonth}
              onChange={(e) => setInvoicesPerMonth(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              max="1000"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="time">Minutes per item (manual)</Label>
            <Input
              id="time"
              type="number"
              value={minutesPerItem}
              onChange={(e) => setMinutesPerItem(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              max="60"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="rate">Your hourly rate ($)</Label>
            <Input
              id="rate"
              type="number"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              max="1000"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white/60 dark:bg-gray-800/60 p-4 rounded-lg text-center">
            <Clock className="h-6 w-6 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-bold text-blue-600">{savings.timeSavedHours}h</div>
            <div className="text-xs text-muted-foreground">Time saved/month</div>
          </div>
          
          <div className="bg-white/60 dark:bg-gray-800/60 p-4 rounded-lg text-center">
            <DollarSign className="h-6 w-6 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-bold text-green-600">${savings.monthlySavings}</div>
            <div className="text-xs text-muted-foreground">Value/month</div>
          </div>
          
          <div className="bg-white/60 dark:bg-gray-800/60 p-4 rounded-lg text-center">
            <TrendingUp className="h-6 w-6 mx-auto mb-2 text-purple-600" />
            <div className="text-2xl font-bold text-purple-600">{savings.roi}%</div>
            <div className="text-xs text-muted-foreground">ROI</div>
          </div>
          
          <div className="bg-white/60 dark:bg-gray-800/60 p-4 rounded-lg text-center">
            <DollarSign className="h-6 w-6 mx-auto mb-2 text-orange-600" />
            <div className="text-2xl font-bold text-orange-600">${savings.netMonthlySavings}</div>
            <div className="text-xs text-muted-foreground">Net savings/month</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 p-4 rounded-lg border border-green-200 dark:border-green-800">
          <div className="text-center space-y-2">
            <h4 className="font-semibold text-green-800 dark:text-green-200">
              Annual Impact
            </h4>
            <div className="text-3xl font-bold text-green-700 dark:text-green-300">
              ${savings.netYearlySavings}
            </div>
            <p className="text-sm text-green-600 dark:text-green-400">
              Net savings per year after Premium subscription
            </p>
          </div>
        </div>

        {savings.netMonthlySavings > 0 ? (
          <div className="text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              Premium pays for itself and saves you <strong>${savings.netMonthlySavings}/month</strong>
            </p>
            <Button 
              onClick={onUpgrade}
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold"
            >
              Start Saving Time & Money
            </Button>
          </div>
        ) : (
          <div className="text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              Even with conservative estimates, Premium streamlines your workflow
            </p>
            <Button 
              onClick={onUpgrade}
              variant="outline"
              className="w-full"
            >
              Try Premium Risk-Free
            </Button>
          </div>
        )}

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            💡 Most users save 3-5 minutes per invoice item with AI assistance
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

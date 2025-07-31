"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Crown, 
  Download, 
  Zap, 
  Clock, 
  TrendingUp, 
  Headphones,
  Users,
  ArrowRight,
  Sparkles
} from "lucide-react";

interface PremiumPreviewProps {
  onUpgrade?: () => void;
}

const premiumFeatures = [
  {
    icon: Sparkles,
    title: "Unlimited Generations",
    description: "Generate as many professional invoice items as you need",
    highlight: true
  },
  {
    icon: Download,
    title: "Export to Multiple Formats",
    description: "PDF, CSV, Excel - perfect for your workflow",
    highlight: true
  },
  {
    icon: Zap,
    title: "Bulk Generation",
    description: "Generate up to 10 items at once to save time",
    highlight: true
  },
  {
    icon: Clock,
    title: "Generation History & Templates",
    description: "Save and reuse your best descriptions",
    highlight: false
  },
  {
    icon: TrendingUp,
    title: "Advanced Industry Categories",
    description: "More specific optimization for your field",
    highlight: false
  },
  {
    icon: Headphones,
    title: "Priority Support",
    description: "Faster response times and dedicated assistance",
    highlight: false
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Share templates and collaborate with your team (coming soon)",
    highlight: false
  }
];

export default function PremiumPreview({ onUpgrade }: PremiumPreviewProps) {
  return (
    <Card className="w-full border-2 border-yellow-200 dark:border-yellow-800 bg-gradient-to-br from-yellow-50/50 to-orange-50/50 dark:from-yellow-950/20 dark:to-orange-950/20">
      <CardHeader className="text-center pb-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Crown className="h-6 w-6 text-yellow-600" />
          <CardTitle className="text-xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
            Unlock Premium Features
          </CardTitle>
        </div>
        <p className="text-muted-foreground text-sm">
          Get unlimited access and powerful tools to streamline your workflow
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid gap-3">
          {premiumFeatures.map((feature, index) => (
            <div 
              key={index}
              className={`flex items-start gap-3 p-3 rounded-lg transition-all duration-200 ${
                feature.highlight 
                  ? 'bg-white/60 dark:bg-gray-800/60 border border-yellow-200 dark:border-yellow-800' 
                  : 'bg-white/30 dark:bg-gray-800/30'
              }`}
            >
              <div className={`p-2 rounded-lg ${
                feature.highlight 
                  ? 'bg-yellow-100 dark:bg-yellow-900/50' 
                  : 'bg-gray-100 dark:bg-gray-800'
              }`}>
                <feature.icon className={`h-4 w-4 ${
                  feature.highlight 
                    ? 'text-yellow-600 dark:text-yellow-400' 
                    : 'text-gray-600 dark:text-gray-400'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium text-sm">{feature.title}</h4>
                  {feature.highlight && (
                    <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200">
                      Popular
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">$15</span>
              <span className="text-sm text-muted-foreground">/month</span>
            </div>
            <p className="text-xs text-muted-foreground">
              or $119/year (save 33%)
            </p>
          </div>
        </div>

        <Button 
          onClick={onUpgrade}
          className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
        >
          <Crown className="h-4 w-4 mr-2" />
          Upgrade to Premium
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            ✨ 30-day money-back guarantee • Cancel anytime
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

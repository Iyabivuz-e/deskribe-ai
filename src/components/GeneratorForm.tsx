"use client";

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Card, CardContent } from "./ui/card";
import { Loader2, Sparkles, Zap, Crown } from "lucide-react";
import { TabKey } from "./sidenav/SideNav";
import { industries } from "@/lib/industries";
import { useUserProfile } from "@/hooks/useUserProfile";
import { isUserPremium, SUBSCRIPTION_LIMITS } from "@/lib/constants";

interface GeneratorFormProps {
  onGenerate?: (description: string, industry: string) => Promise<void>;
  isLoading?: boolean;
  disabled?: boolean;
  onSuccess?: () => void; // Callback for successful generation
  onUpgrade?: () => void; // Callback for upgrade action
}

export default function GeneratorForm({
  onGenerate = async () => { },
  isLoading = false,
  disabled = false,
  onSuccess,
  onUpgrade,
}: GeneratorFormProps) {
  const [description, setDescription] = useState("");
  const [industry, setIndustry] = useState("technology");
  const [charCount, setCharCount] = useState(0);
  const [previousIsLoading, setPreviousIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("generator");

  const { userProfile } = useUserProfile();

  // Check if user has hit their quota
  const hasHitQuota = !isUserPremium(userProfile?.subscription_status) &&
    (userProfile?.free_generations_used || 0) >= SUBSCRIPTION_LIMITS.FREE_MONTHLY_LIMIT;

  // Clear form when generation is successful
  useEffect(() => {
    if (previousIsLoading && !isLoading) {
      // Generation just finished (was loading, now not loading)
      setDescription("");
      setCharCount(0);
      setIndustry("technology");
      onSuccess?.(); // Call success callback for auto-scroll
    }
    setPreviousIsLoading(isLoading);
  }, [isLoading, previousIsLoading, onSuccess]);

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setDescription(value);
    setCharCount(value.length);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim().length === 0) return;

    // Check quota before generating
    if (hasHitQuota) {
      setActiveTab("upgrade")
      onUpgrade?.();
      return;
    }

    await onGenerate(description, industry);
  };

  return (
    <Card className="group relative overflow-hidden bg-card/30 backdrop-blur-xl border border-border/50 hover:border-primary/30 transition-all duration-500 shadow-lg hover:shadow-xl">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <CardContent className="relative p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10">
            <Zap className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-semibold">Describe Your Work</h3>
            <p className="text-sm text-muted-foreground">We'll transform it into professional language</p>
          </div>
        </div>

        {/* Quota Warning */}
        {hasHitQuota && (
          <div className="mb-6 p-4 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-yellow-500/20">
                <Crown className="h-4 w-4 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-semibold text-yellow-800 dark:text-yellow-200">
                  Monthly Limit Reached
                </h4>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  You've used all {SUBSCRIPTION_LIMITS.FREE_MONTHLY_LIMIT} free generations this month. Upgrade to Premium for unlimited access!
                </p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <div className="relative">
              <Textarea
                placeholder="Describe the work you did... Be as detailed or brief as you like!"
                className="min-h-[140px] resize-none bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 focus:bg-background/80 transition-all duration-300 text-base leading-relaxed"
                value={description}
                onChange={handleDescriptionChange}
                disabled={isLoading || disabled || hasHitQuota}
              />
              <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">
                {charCount}/500
              </div>
            </div>

            <div className="bg-muted/30 rounded-lg p-4 border border-border/30">
              <div className="text-xs font-medium text-muted-foreground mb-2">💡 Example:</div>
              <div className="text-sm text-muted-foreground italic leading-relaxed">
                "Fixed a critical bug in the user login system that was causing authentication failures,
                then implemented a new user profile feature with avatar uploads and preference settings"
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-end">
            <div className="space-y-3">
              <label htmlFor="industry" className="text-sm font-medium flex items-center gap-2">
                <span>Industry</span>
                <span className="text-xs text-muted-foreground">(helps with context)</span>
              </label>
              <Select
                value={industry}
                onValueChange={setIndustry}
                disabled={isLoading || disabled || hasHitQuota}
              >
                <SelectTrigger
                  id="industry"
                  className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 h-12 text-base"
                >
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent className="bg-background/95 backdrop-blur-xl border border-border/50">
                  {industries.map((ind) => (
                    <SelectItem
                      key={ind.value}
                      value={ind.value}
                      className="hover:bg-primary/10 focus:bg-primary/10 cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{ind.icon}</span>
                        <span>{ind.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              size="lg"
              className={`group relative h-12 px-8 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 ${hasHitQuota
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white'
                  : 'bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground'
                }`}
              disabled={isLoading || disabled || (!hasHitQuota && description.trim().length === 0)}
            >
              {isLoading ? (
                <div className="flex items-center">
                  <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                  <span>Generating Magic...</span>
                </div>
              ) : hasHitQuota ? (
                <div className="flex items-center">
                  <Crown className="mr-3 h-5 w-5 group-hover:animate-pulse" />
                  <span>Upgrade to Premium</span>
                </div>
              ) : (
                <div className="flex items-center">
                  <Sparkles className="mr-3 h-5 w-5 group-hover:animate-pulse" />
                  <span>Generate Professional Description</span>
                </div>
              )}

              {!isLoading && !hasHitQuota && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-primary/30 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
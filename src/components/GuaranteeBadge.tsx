"use client";

import { Shield, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GuaranteeBadgeProps {
  className?: string;
  variant?: "default" | "outline" | "secondary";
}

export default function GuaranteeBadge({ 
  className = "", 
  variant = "default" 
}: GuaranteeBadgeProps) {
  return (
    <Badge 
      variant={variant}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-800 border-green-200 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800 ${className}`}
    >
      <Shield className="h-3.5 w-3.5" />
      <span className="font-medium">30-Day Money-Back Guarantee</span>
      <CheckCircle className="h-3.5 w-3.5" />
    </Badge>
  );
}

export function GuaranteeText({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 text-sm text-muted-foreground ${className}`}>
      <Shield className="h-4 w-4 text-green-600" />
      <span>30-day money-back guarantee • Cancel anytime</span>
    </div>
  );
}

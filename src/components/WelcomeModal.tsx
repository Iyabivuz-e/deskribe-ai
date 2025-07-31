"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  Zap, 
  FileText, 
  Clock, 
  Download, 
  TrendingUp,
  ArrowRight,
  Gift,
  Crown
} from "lucide-react";

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
}

export default function WelcomeModal({ isOpen, onClose, userName }: WelcomeModalProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: `Welcome to Deskribe AI${userName ? `, ${userName}` : ''}! 🎉`,
      content: (
        <div className="space-y-4">
          <div className="text-center">
            <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary to-primary/80 rounded-full flex items-center justify-center mb-4">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <p className="text-lg text-muted-foreground">
              Transform your casual work descriptions into professional, client-ready invoice line items in seconds.
            </p>
          </div>
          
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 border-green-200 dark:border-green-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Gift className="h-6 w-6 text-green-600" />
                <div>
                  <h4 className="font-semibold text-green-800 dark:text-green-200">
                    You get 5 free generations to start!
                  </h4>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    Perfect for testing our AI-powered invoice generator
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    },
    {
      title: "How It Works ⚡",
      content: (
        <div className="space-y-4">
          <div className="grid gap-4">
            <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">1</div>
              <div>
                <h4 className="font-medium">Enter Your Work Description</h4>
                <p className="text-sm text-muted-foreground">Type something like "worked on website" or "fixed bugs"</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">2</div>
              <div>
                <h4 className="font-medium">Choose Your Industry</h4>
                <p className="text-sm text-muted-foreground">Select from 20+ specialized categories for better results</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">3</div>
              <div>
                <h4 className="font-medium">Get Professional Results</h4>
                <p className="text-sm text-muted-foreground">Receive polished, client-ready descriptions instantly</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Unlock Premium Features 👑",
      content: (
        <div className="space-y-4">
          <div className="text-center mb-4">
            <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200">
              <Crown className="h-3 w-3 mr-1" />
              Premium Features
            </Badge>
          </div>
          
          <div className="grid gap-3">
            <div className="flex items-center gap-3 p-2">
              <Sparkles className="h-5 w-5 text-yellow-600" />
              <span className="text-sm">Unlimited AI generations</span>
            </div>
            <div className="flex items-center gap-3 p-2">
              <Download className="h-5 w-5 text-blue-600" />
              <span className="text-sm">Export to PDF, CSV, Excel</span>
            </div>
            <div className="flex items-center gap-3 p-2">
              <Zap className="h-5 w-5 text-purple-600" />
              <span className="text-sm">Bulk generation (up to 10 items)</span>
            </div>
            <div className="flex items-center gap-3 p-2">
              <Clock className="h-5 w-5 text-green-600" />
              <span className="text-sm">Generation history & templates</span>
            </div>
            <div className="flex items-center gap-3 p-2">
              <TrendingUp className="h-5 w-5 text-orange-600" />
              <span className="text-sm">Advanced industry optimization</span>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800 text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">$15/month</div>
            <p className="text-sm text-muted-foreground">or $119/year (save 33%)</p>
          </div>
        </div>
      )
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const skipTour = () => {
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">
            {steps[currentStep].title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="py-4">
          {steps[currentStep].content}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex space-x-1">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentStep ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
          
          <div className="flex gap-2">
            {currentStep > 0 && (
              <Button variant="outline" size="sm" onClick={prevStep}>
                Back
              </Button>
            )}
            
            <Button variant="ghost" size="sm" onClick={skipTour}>
              Skip
            </Button>
            
            <Button size="sm" onClick={nextStep}>
              {currentStep === steps.length - 1 ? (
                <>
                  Get Started
                  <ArrowRight className="h-4 w-4 ml-1" />
                </>
              ) : (
                'Next'
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

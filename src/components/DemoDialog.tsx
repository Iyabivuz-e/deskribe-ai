"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import GeneratorForm from "@/components/GeneratorForm";
import OutputCard from "@/components/OutputCard";
import { X, Sparkles } from "lucide-react";

interface DemoDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DemoDialog = ({
  open = false,
  onOpenChange = () => {},
}: DemoDialogProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState("");
  const [hasGenerated, setHasGenerated] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleGenerate = async (description: string, industry: string) => {
    setIsGenerating(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    const sampleOutputs = [
      "Created comprehensive responsive website design with mobile-first approach, including custom animations, interactive elements, and cross-browser compatibility testing. Delivered all assets and documentation within agreed timeline.",
      "Developed and implemented advanced user authentication system with multi-factor authentication, password encryption, and session management. Includes comprehensive security testing and documentation.",
      "Designed and executed complete brand identity package including logo design, color palette, typography guidelines, and brand application across digital and print materials.",
      "Conducted thorough market research analysis and competitive assessment, delivering actionable insights and strategic recommendations for product positioning and market entry.",
      "Built scalable e-commerce platform with payment integration, inventory management, and admin dashboard. Implemented security protocols and performance optimization for high-traffic handling.",
      "Created comprehensive digital marketing strategy including SEO optimization, social media campaigns, and conversion funnel analysis. Delivered measurable ROI improvements and brand awareness growth.",
    ];
    
    const randomOutput = sampleOutputs[Math.floor(Math.random() * sampleOutputs.length)];
    setGeneratedOutput(randomOutput);
    setHasGenerated(true);
    setIsGenerating(false);
  };

  const handleRegenerate = async () => {
    await handleGenerate("", "technology");
  };

  const handleSignUp = () => {
    onOpenChange(false);
    // Add navigation to sign-up page here
  };

  if (!mounted) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[95vh] overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 border border-border/50 shadow-2xl backdrop-blur-xl">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-tr from-blue-500/10 to-primary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Noise Overlay */}
        {/* <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml,%3Csvg viewBox=\"0 0 256 256\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"4\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')] pointer-events-none"></div> */}

        <DialogHeader className="relative z-10 pb-6 border-b border-border/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div>
                <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Try Deskribe AI Demo
                </DialogTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Experience the power of AI-driven invoice generation
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="relative z-20 hover:bg-muted/50 rounded-xl"
              onClick={() => onOpenChange(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className="relative z-10 space-y-8 py-6 overflow-y-auto max-h-[calc(95vh-200px)]">
          <GeneratorForm onGenerate={handleGenerate} isLoading={isGenerating} />
          
          {hasGenerated && (
            <div className="animate-in slide-in-from-bottom-4 duration-500">
              <OutputCard
                generatedText={generatedOutput}
                onRegenerate={handleRegenerate}
              />
            </div>
          )}

          {/* CTA Section */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl blur-xl"></div>
            <div className="relative bg-card/50 backdrop-blur-xl border border-primary/20 rounded-2xl p-8 text-center">
              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
                  ✨ This is just a demo
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Ready for the Full Experience?
                </h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Sign up to save your work, get unlimited generations, and access advanced features.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button
                    size="lg"
                    className="group relative px-8 py-4 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    onClick={handleSignUp}
                  >
                    <span className="relative z-10">Start Free Trial</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-primary/30 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 py-4 border-2 border-border hover:border-primary/50 rounded-xl font-semibold transition-all duration-300 hover:bg-primary/5"
                    onClick={() => onOpenChange(false)}
                  >
                    Maybe Later
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DemoDialog;
"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import GeneratorForm from "@/components/GeneratorForm";
import OutputCard from "@/components/OutputCard";
import { X } from "lucide-react";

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

  const handleGenerate = async (description: string, industry: string) => {
    setIsGenerating(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const sampleOutputs = [
      "Created comprehensive responsive website design with mobile-first approach, including custom animations, interactive elements, and cross-browser compatibility testing. Delivered all assets and documentation within agreed timeline.",
      "Developed and implemented advanced user authentication system with multi-factor authentication, password encryption, and session management. Includes comprehensive security testing and documentation.",
      "Designed and executed complete brand identity package including logo design, color palette, typography guidelines, and brand application across digital and print materials.",
      "Conducted thorough market research analysis and competitive assessment, delivering actionable insights and strategic recommendations for product positioning and market entry.",
    ];

    const randomOutput =
      sampleOutputs[Math.floor(Math.random() * sampleOutputs.length)];
    setGeneratedOutput(randomOutput);
    setHasGenerated(true);
    setIsGenerating(false);
  };

  const handleRegenerate = async () => {
    await handleGenerate("", "technology");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background">
        <DialogHeader className="relative">
          <DialogTitle className="text-2xl font-bold text-center">
            Try Deskribe AI Demo
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-0"
            onClick={() => onOpenChange(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          <GeneratorForm onGenerate={handleGenerate} isLoading={isGenerating} />

          {hasGenerated && (
            <OutputCard
              generatedText={generatedOutput}
              onRegenerate={handleRegenerate}
            />
          )}

          <div className="text-center pt-4 border-t">
            <p className="text-sm text-muted-foreground mb-4">
              This is a demo. Sign up to save your work and get unlimited
              generations.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
              onClick={() => onOpenChange(false)}
            >
              Sign Up to Get Started
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DemoDialog;

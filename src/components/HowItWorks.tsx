"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Edit3, 
  Sparkles, 
  Copy, 
  ArrowRight, 
  Play, 
  Pause,
  RotateCcw,
  Zap,
  Clock,
  CheckCircle
} from "lucide-react";

interface HowItWorksProps {
  onTryDemo?: () => void;
}

export default function HowItWorks({ onTryDemo }: HowItWorksProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const steps = [
    {
      icon: Edit3,
      title: "Enter Your Work",
      description: "Type your casual work description",
      example: "worked on website",
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20"
    },
    {
      icon: Sparkles,
      title: "AI Transforms",
      description: "Our AI analyzes and enhances your text",
      example: "Processing with GPT-4...",
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20"
    },
    {
      icon: Copy,
      title: "Get Professional Result",
      description: "Copy your polished, client-ready description",
      example: "Website Development & Optimization: Comprehensive debugging, performance enhancement, and user experience improvements including responsive design implementation and cross-browser compatibility testing.",
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20"
    }
  ];

  const startAnimation = () => {
    setIsAnimating(true);
    setActiveStep(0);
    
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          setIsAnimating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2000);
  };

  const resetAnimation = () => {
    setActiveStep(0);
    setIsAnimating(false);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Zap className="h-3 w-3 mr-1" />
            How It Works
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              From Casual to
            </span>
            <br />
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Professional in Seconds
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Watch how our AI transforms your simple work descriptions into polished, invoice-ready line items
          </p>
        </div>

        {/* Interactive Demo */}
        <div className="mb-16">
          <Card className="max-w-4xl mx-auto bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-border/50">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-semibold">Live Demo</h3>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={startAnimation}
                    disabled={isAnimating}
                    className="flex items-center gap-2"
                  >
                    {isAnimating ? (
                      <>
                        <Pause className="h-4 w-4" />
                        Running...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        Watch Demo
                      </>
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={resetAnimation}
                    className="flex items-center gap-2"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </Button>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = activeStep >= index;
                  const isCurrent = activeStep === index;
                  
                  return (
                    <div
                      key={index}
                      className={`relative transition-all duration-1000 ${
                        isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-60'
                      }`}
                    >
                      <Card className={`relative overflow-hidden transition-all duration-500 ${
                        isCurrent ? 'ring-2 ring-primary shadow-lg' : ''
                      }`}>
                        <div className={`absolute inset-0 bg-gradient-to-br ${step.bgColor} opacity-50`}></div>
                        <CardContent className="relative p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center transition-all duration-500 ${
                              isCurrent ? 'scale-110' : ''
                            }`}>
                              <Icon className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold">{step.title}</h4>
                              <p className="text-sm text-muted-foreground">{step.description}</p>
                            </div>
                          </div>
                          
                          <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4 border border-border/50">
                            <div className="text-sm font-mono">
                              {index === 1 && isCurrent ? (
                                <div className="flex items-center gap-2">
                                  <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full"></div>
                                  <span className="text-primary">{step.example}</span>
                                </div>
                              ) : (
                                <span className={`transition-all duration-500 ${
                                  isActive ? 'text-foreground' : 'text-muted-foreground'
                                }`}>
                                  {step.example}
                                </span>
                              )}
                            </div>
                          </div>
                          
                          {isActive && (
                            <div className="absolute top-2 right-2">
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            </div>
                          )}
                        </CardContent>
                      </Card>
                      
                      {index < steps.length - 1 && (
                        <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                          <ArrowRight className={`h-6 w-6 transition-colors duration-500 ${
                            activeStep > index ? 'text-primary' : 'text-muted-foreground'
                          }`} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="text-center p-6 bg-gradient-to-br from-blue-50/50 to-blue-100/50 dark:from-blue-950/20 dark:to-blue-900/20 border-blue-200 dark:border-blue-800">
            <Clock className="h-12 w-12 mx-auto mb-4 text-blue-600" />
            <h3 className="text-xl font-semibold mb-2">Save 5+ Minutes</h3>
            <p className="text-muted-foreground">Per invoice item. That's 30-50 minutes saved monthly for most users.</p>
          </Card>
          
          <Card className="text-center p-6 bg-gradient-to-br from-green-50/50 to-green-100/50 dark:from-green-950/20 dark:to-green-900/20 border-green-200 dark:border-green-800">
            <Sparkles className="h-12 w-12 mx-auto mb-4 text-green-600" />
            <h3 className="text-xl font-semibold mb-2">Professional Quality</h3>
            <p className="text-muted-foreground">AI-powered descriptions that impress clients and justify your rates.</p>
          </Card>
          
          <Card className="text-center p-6 bg-gradient-to-br from-purple-50/50 to-purple-100/50 dark:from-purple-950/20 dark:to-purple-900/20 border-purple-200 dark:border-purple-800">
            <Zap className="h-12 w-12 mx-auto mb-4 text-purple-600" />
            <h3 className="text-xl font-semibold mb-2">Instant Results</h3>
            <p className="text-muted-foreground">No more staring at blank screens. Get professional descriptions in seconds.</p>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={onTryDemo}
            className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Play className="h-5 w-5 mr-2" />
            Try Interactive Demo
          </Button>
        </div>
      </div>
    </section>
  );
}

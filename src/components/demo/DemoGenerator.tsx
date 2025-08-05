"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  Loader2, 
  Copy, 
  CheckCircle, 
  ArrowRight,
  Lock,
  Zap,
  Users,
  Star
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from '@/hooks/use-toast';

interface DemoGeneratorProps {
  onConversion?: () => void;
}

export default function DemoGenerator({ onConversion }: DemoGeneratorProps) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasUsedDemo, setHasUsedDemo] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  // Check if user has already used demo in this session
  useEffect(() => {
    const demoUsed = sessionStorage.getItem('demo_used');
    if (demoUsed === 'true') {
      setHasUsedDemo(true);
    }
  }, []);

  const handleDemoGenerate = async () => {
    if (!input.trim()) {
      toast({
        title: "Input required",
        description: "Please describe the work you want to generate an invoice for.",
        variant: "destructive"
      });
      return;
    }

    if (hasUsedDemo) {
      toast({
        title: "Demo limit reached",
        description: "Sign up for free to continue generating invoices!",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);

    try {
      const response = await fetch('/api/demo-generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input: input.trim() }),
      });

      const data = await response.json();

      if (response.ok) {
        setOutput(data.output);
        setHasUsedDemo(true);
        sessionStorage.setItem('demo_used', 'true');
        
        toast({
          title: "Demo generation complete!",
          description: "Sign up to save your results and get unlimited generations.",
        });
      } else {
        throw new Error(data.error || 'Generation failed');
      }
    } catch (error) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Demo generation error:', error);
      }
      toast({
        title: "Generation failed",
        description: "Please try again or sign up for a more reliable experience.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      toast({
        title: "Copied to clipboard!",
        description: "The generated content has been copied.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Please select and copy the text manually.",
        variant: "destructive"
      });
    }
  };

  const handleSignUp = () => {
    router.push('/sign-up');
    onConversion?.();
  };

  return (
    <div className="space-y-6">
      {/* Demo Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Badge variant="secondary" className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800">
            <Zap className="h-3 w-3 mr-1" />
            Free Demo
          </Badge>
          <Badge variant="outline" className="text-muted-foreground">
            {hasUsedDemo ? '0/1 uses remaining' : '1/1 uses remaining'}
          </Badge>
        </div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Try Deskribe AI Free
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Experience our AI-powered invoice generation with one free demo. 
          No signup required - see the magic in action!
        </p>
      </div>

      {/* Demo Generator */}
      <Card className="border-2 border-dashed border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Demo Generator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Describe your work or service:
            </label>
            <Textarea
              placeholder="Example: Website design and development for a local restaurant, including responsive design, menu integration, and online ordering system..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={hasUsedDemo}
              className="min-h-[100px] resize-none"
              maxLength={500}
            />
            <div className="flex justify-between items-center text-xs text-muted-foreground">
              <span>Be specific for better results</span>
              <span>{input.length}/500</span>
            </div>
          </div>

          <Button
            onClick={handleDemoGenerate}
            disabled={isGenerating || hasUsedDemo || !input.trim()}
            className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating Demo...
              </>
            ) : hasUsedDemo ? (
              <>
                <Lock className="h-4 w-4 mr-2" />
                Demo Used - Sign Up for More
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Generate Demo Invoice
              </>
            )}
          </Button>

          {hasUsedDemo && !output && (
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground mb-3">
                You've used your free demo! Sign up to continue generating professional invoices.
              </p>
              <Button onClick={handleSignUp} variant="outline" size="sm">
                <ArrowRight className="h-4 w-4 mr-2" />
                Sign Up Free
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Demo Output */}
      {output && (
        <Card className="border-green-200 bg-green-50/50 dark:border-green-800 dark:bg-green-950/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
                <CheckCircle className="h-5 w-5" />
                Demo Result
              </CardTitle>
              <Button
                onClick={copyToClipboard}
                variant="outline"
                size="sm"
                className="border-green-200 hover:bg-green-100 dark:border-green-800 dark:hover:bg-green-900/20"
              >
                {copied ? (
                  <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4 mr-2" />
                )}
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-green-200 dark:border-green-800">
              <pre className="whitespace-pre-wrap text-sm font-mono text-foreground">
                {output}
              </pre>
            </div>
            
            {/* Conversion CTA */}
            <div className="mt-4 p-4 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-lg border border-primary/20">
              <div className="text-center space-y-3">
                <h3 className="font-semibold text-primary">Love what you see?</h3>
                <p className="text-sm text-muted-foreground">
                  Sign up for free to save your results, get unlimited generations, and access premium features!
                </p>
                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                  <Button onClick={handleSignUp} className="bg-primary hover:bg-primary/90">
                    <ArrowRight className="h-4 w-4 mr-2" />
                    Sign Up Free
                  </Button>
                  <Button 
                    onClick={() => router.push('/pricing')} 
                    variant="outline"
                    className="border-primary/20 hover:bg-primary/5"
                  >
                    <Star className="h-4 w-4 mr-2" />
                    View Pricing
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Demo Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="text-center p-4">
          <div className="flex justify-center mb-2">
            <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
              <Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h3 className="font-semibold mb-1">Instant Results</h3>
          <p className="text-xs text-muted-foreground">
            See AI-generated invoice descriptions in seconds
          </p>
        </Card>

        <Card className="text-center p-4">
          <div className="flex justify-center mb-2">
            <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
              <Users className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h3 className="font-semibold mb-1">No Signup Required</h3>
          <p className="text-xs text-muted-foreground">
            Try our AI technology without any commitment
          </p>
        </Card>

        <Card className="text-center p-4">
          <div className="flex justify-center mb-2">
            <div className="h-10 w-10 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center">
              <Star className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <h3 className="font-semibold mb-1">Professional Quality</h3>
          <p className="text-xs text-muted-foreground">
            Experience the same AI that powers our premium users
          </p>
        </Card>
      </div>
    </div>
  );
}

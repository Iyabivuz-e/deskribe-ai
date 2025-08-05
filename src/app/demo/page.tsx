// app/demo/page.tsx - Public demo page
import { Metadata } from 'next';
import DemoGenerator from '@/components/demo/DemoGenerator';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Sparkles, 
  CheckCircle, 
  Users, 
  Zap,
  Star,
  Download,
  Shield,
  Clock
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free AI Invoice Generator Demo | Deskribe AI',
  description: 'Try our AI-powered invoice generator for free. No signup required. Generate professional invoice descriptions instantly with artificial intelligence.',
  keywords: 'AI invoice generator, free demo, invoice automation, business tools, AI writing',
  openGraph: {
    title: 'Free AI Invoice Generator Demo | Deskribe AI',
    description: 'Try our AI-powered invoice generator for free. No signup required.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button asChild variant="ghost" size="sm">
                <Link href="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Link>
              </Button>
              <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary" />
                <span className="font-bold text-xl">Deskribe AI</span>
                <Badge variant="secondary" className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 dark:text-blue-400">
                  Demo
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href="/sign-in">Sign In</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/sign-up">Sign Up Free</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-12">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
              Try Deskribe AI Free
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the power of AI-generated invoice descriptions. 
              No signup required - see the magic in action with our free demo!
            </p>
          </div>

          {/* Demo Stats */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-green-500" />
              <span>10,000+ demos completed</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-500" />
              <span>Average generation: 3 seconds</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-purple-500" />
              <span>No data stored</span>
            </div>
          </div>
        </div>

        {/* Demo Generator Component */}
        <DemoGenerator />

        {/* Features Comparison */}
        <div className="mt-16 space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">See What You're Missing</h2>
            <p className="text-muted-foreground">
              The demo is just the beginning. Here's what you get with a free account:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Demo Features */}
            <Card className="border-2 border-dashed border-muted-foreground/20">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <Badge variant="outline" className="mb-2">Demo Version</Badge>
                  <h3 className="text-xl font-semibold">What You Just Tried</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm">1 AI generation per session</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm">Basic invoice descriptions</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm">Copy to clipboard</span>
                  </li>
                  <li className="flex items-center gap-3 opacity-50">
                    <div className="h-4 w-4 rounded-full border-2 border-muted-foreground/30 flex-shrink-0" />
                    <span className="text-sm line-through">Results not saved</span>
                  </li>
                  <li className="flex items-center gap-3 opacity-50">
                    <div className="h-4 w-4 rounded-full border-2 border-muted-foreground/30 flex-shrink-0" />
                    <span className="text-sm line-through">No export options</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Free Account Features */}
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <Badge className="mb-2 bg-primary">Free Account</Badge>
                  <h3 className="text-xl font-semibold">Sign Up & Get</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm font-medium">5 generations per month</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm font-medium">Save your results</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm font-medium">Generation history</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm font-medium">Basic export options</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm font-medium">Email support</span>
                  </li>
                </ul>
                <Button asChild className="w-full mt-4">
                  <Link href="/sign-up">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Sign Up Free
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Premium Teaser */}
          <Card className="border-2 border-gradient-to-r from-yellow-400/20 to-orange-500/20 bg-gradient-to-br from-yellow-50/50 to-orange-50/50 dark:from-yellow-950/20 dark:to-orange-950/20">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Star className="h-5 w-5 text-yellow-500" />
                <Badge variant="outline" className="border-yellow-500/20 text-yellow-700 dark:text-yellow-400">
                  Premium
                </Badge>
                <Star className="h-5 w-5 text-yellow-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Want Even More?</h3>
              <p className="text-muted-foreground mb-4">
                Upgrade to Premium for unlimited generations, advanced exports, and priority support.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm mb-4">
                <span className="flex items-center gap-1">
                  <Zap className="h-4 w-4 text-blue-500" />
                  Unlimited generations
                </span>
                <span className="flex items-center gap-1">
                  <Download className="h-4 w-4 text-green-500" />
                  PDF, CSV, Excel export
                </span>
                <span className="flex items-center gap-1">
                  <Shield className="h-4 w-4 text-purple-500" />
                  Priority support
                </span>
              </div>
              <Button asChild variant="outline" className="border-yellow-500/20 hover:bg-yellow-50 dark:hover:bg-yellow-950/20">
                <Link href="/pricing">
                  View Pricing
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Is the demo really free?</h3>
                <p className="text-sm text-muted-foreground">
                  Yes! No signup, no credit card, no hidden fees. Try our AI once per session completely free.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">How is this different from the full version?</h3>
                <p className="text-sm text-muted-foreground">
                  The demo uses the same AI but limits you to one generation and doesn't save results. Sign up for more!
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Do you store my demo input?</h3>
                <p className="text-sm text-muted-foreground">
                  No, demo inputs and outputs are not stored. Only rate limiting data is temporarily cached.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Can I use this for my business?</h3>
                <p className="text-sm text-muted-foreground">
                  The demo is for evaluation only. For business use, please sign up for a free or premium account.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer CTA */}
      <footer className="border-t bg-muted/30 mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of professionals who use Deskribe AI to generate professional invoices and documents in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/sign-up">
                <Sparkles className="h-4 w-4 mr-2" />
                Start Free Account
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/pricing">
                <Star className="h-4 w-4 mr-2" />
                View All Plans
              </Link>
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}

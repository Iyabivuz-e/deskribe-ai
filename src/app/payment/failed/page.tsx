"use client";

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  XCircle, 
  AlertCircle,
  ArrowRight,
  Home,
  CreditCard,
  RefreshCw,
  HelpCircle
} from 'lucide-react';

function PaymentFailedContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [reason, setReason] = useState<string>('');

  useEffect(() => {
    const errorReason = searchParams.get('reason') || 'Unknown error';
    const cancelled = searchParams.get('cancelled');

    if (cancelled === 'true') {
      setReason('Payment was cancelled by user');
    } else {
      setReason(errorReason);
    }
  }, [searchParams]);

  const handleRetryPayment = () => {
    router.push('/pricing');
  };

  const handleGoToDashboard = () => {
    router.push('/dashboard');
  };

  const handleContactSupport = () => {
    // You can replace this with your support system
    window.open('mailto:support@deskribe.ai?subject=Payment Issue&body=I encountered an issue with my payment. Error: ' + reason, '_blank');
  };

  const getErrorMessage = (reason: string) => {
    if (reason.includes('cancelled')) {
      return {
        title: 'Payment Cancelled',
        message: 'You cancelled the payment process. No charges were made to your account.',
        icon: <AlertCircle className="h-16 w-16 text-primary" />,
        type: 'cancelled'
      };
    }

    return {
      title: 'Payment Failed',
      message: 'We were unable to process your payment. Please try again or contact support.',
      icon: <XCircle className="h-16 w-16 text-destructive" />,
      type: 'failed'
    };
  };

  const errorInfo = getErrorMessage(reason);

  return (
    <div className={`min-h-screen bg-gradient-to-br ${errorInfo.type === 'cancelled' ? 'from-primary/5 via-background to-primary/10' : 'from-destructive/5 via-background to-destructive/10'} flex items-center justify-center p-4`}>
      <Card className={`w-full max-w-lg ${errorInfo.type === 'cancelled' ? 'border-primary/20' : 'border-destructive/20'}`}>
        <CardHeader>
          <CardTitle className={`text-center ${errorInfo.type === 'cancelled' ? 'text-primary' : 'text-destructive'}`}>
            {errorInfo.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="mb-4">
            {errorInfo.icon}
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold">{errorInfo.message}</h2>
            {reason && reason !== 'Unknown error' && (
              <p className="text-sm text-muted-foreground">
                Reason: {reason}
              </p>
            )}
          </div>

          <div className={`${errorInfo.type === 'cancelled' ? 'bg-primary/10 border-primary/20' : 'bg-destructive/10 border-destructive/20'} p-4 rounded-lg border`}>
            <h3 className={`font-semibold ${errorInfo.type === 'cancelled' ? 'text-primary' : 'text-destructive'} mb-2`}>What you can do:</h3>
            <ul className={`text-sm ${errorInfo.type === 'cancelled' ? 'text-primary/80' : 'text-destructive/80'} space-y-1 text-left`}>
              <li className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Try the payment again with a different card
              </li>
              <li className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Check that your card details are correct
              </li>
              <li className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Ensure you have sufficient funds
              </li>
              <li className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4" />
                Contact your bank if the issue persists
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <Button onClick={handleRetryPayment} className="w-full" size="lg">
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Payment Again
            </Button>
            
            <div className="flex gap-2">
              <Button onClick={handleGoToDashboard} variant="outline" className="flex-1">
                <Home className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
              <Button onClick={handleContactSupport} variant="outline" className="flex-1">
                <HelpCircle className="h-4 w-4 mr-2" />
                Support
              </Button>
            </div>
          </div>

          <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
            <h3 className="font-semibold text-primary mb-2">Still want Premium?</h3>
            <p className="text-sm text-primary/80 mb-3">
              You can continue using Deskribe AI with our free plan, or try upgrading again when you're ready.
            </p>
            <div className="text-sm text-primary/80 space-y-1">
              <p><strong>Free Plan includes:</strong></p>
              <ul className="list-disc list-inside space-y-1">
                <li>5 AI generations per month</li>
                <li>Basic invoice line item generation</li>
                <li>Standard support</li>
              </ul>
            </div>
          </div>

          <div className="text-xs text-muted-foreground">
            <p>No charges were made to your account.</p>
            <p>Need help? Contact us at support@deskribe.ai</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function PaymentFailedPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg border-primary/20">
          <CardContent className="text-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading...</p>
          </CardContent>
        </Card>
      </div>
    }>
      <PaymentFailedContent />
    </Suspense>
  );
}

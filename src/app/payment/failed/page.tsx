"use client";

import React, { useEffect, useState } from 'react';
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

export default function PaymentFailedPage() {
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
        icon: <AlertCircle className="h-16 w-16 text-yellow-500" />,
        color: 'yellow'
      };
    }
    
    return {
      title: 'Payment Failed',
      message: 'We were unable to process your payment. Please try again or contact support.',
      icon: <XCircle className="h-16 w-16 text-red-500" />,
      color: 'red'
    };
  };

  const errorInfo = getErrorMessage(reason);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-${errorInfo.color}-50 via-background to-${errorInfo.color}-50 flex items-center justify-center p-4`}>
      <Card className={`w-full max-w-lg border-${errorInfo.color}-200`}>
        <CardHeader>
          <CardTitle className={`text-center text-${errorInfo.color}-600`}>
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

          <div className={`bg-${errorInfo.color}-50 p-4 rounded-lg border border-${errorInfo.color}-200`}>
            <h3 className={`font-semibold text-${errorInfo.color}-800 mb-2`}>What you can do:</h3>
            <ul className={`text-sm text-${errorInfo.color}-700 space-y-1 text-left`}>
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

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-2">Still want Premium?</h3>
            <p className="text-sm text-blue-700 mb-3">
              You can continue using Deskribe AI with our free plan, or try upgrading again when you're ready.
            </p>
            <div className="text-sm text-blue-700 space-y-1">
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

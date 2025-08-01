"use client";

import React, { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Loader2, 
  ArrowRight,
  Home,
  CreditCard
} from 'lucide-react';

interface PaymentStatusProps {
  onClose?: () => void;
}

export default function PaymentStatus({ onClose }: PaymentStatusProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState<'loading' | 'success' | 'error' | 'cancelled'>('loading');
  const [message, setMessage] = useState('');
  const [details, setDetails] = useState<any>(null);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    const upgrade = searchParams.get('upgrade');
    const cancelled = searchParams.get('cancelled');

    if (cancelled === 'true' || upgrade === 'cancelled') {
      setStatus('cancelled');
      setMessage('Payment was cancelled. You can try again anytime.');
      return;
    }

    if (upgrade === 'success') {
      setStatus('success');
      setMessage('Welcome to Deskribe AI Premium! Your upgrade was successful.');
      return;
    }

    if (sessionId) {
      verifyPayment(sessionId);
    } else {
      setStatus('error');
      setMessage('No payment session found.');
    }
  }, [searchParams]);

  const verifyPayment = async (sessionId: string) => {
    try {
      const response = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sessionId }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setMessage(data.message || 'Payment successful! Welcome to Premium.');
        setDetails(data.details);
      } else {
        setStatus('error');
        setMessage(data.error || 'Payment verification failed.');
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      setStatus('error');
      setMessage('Failed to verify payment. Please contact support if you were charged.');
    }
  };

  const handleContinue = () => {
    if (onClose) {
      onClose();
    } else {
      router.push('/dashboard');
    }
  };

  const handleRetry = () => {
    router.push('/pricing');
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'loading':
        return <Loader2 className="h-12 w-12 text-blue-500 animate-spin" />;
      case 'success':
        return <CheckCircle className="h-12 w-12 text-green-500" />;
      case 'error':
        return <XCircle className="h-12 w-12 text-red-500" />;
      case 'cancelled':
        return <AlertCircle className="h-12 w-12 text-yellow-500" />;
      default:
        return <Loader2 className="h-12 w-12 text-blue-500 animate-spin" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'success':
        return 'border-green-200 bg-green-50';
      case 'error':
        return 'border-red-200 bg-red-50';
      case 'cancelled':
        return 'border-yellow-200 bg-yellow-50';
      default:
        return 'border-blue-200 bg-blue-50';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className={`w-full max-w-md ${getStatusColor()}`}>
        <CardHeader>
          <CardTitle className="text-center">
            {status === 'loading' && 'Processing Payment...'}
            {status === 'success' && 'Payment Successful!'}
            {status === 'error' && 'Payment Failed'}
            {status === 'cancelled' && 'Payment Cancelled'}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="flex justify-center">
            {getStatusIcon()}
          </div>

          <div className="space-y-2">
            <p className="text-lg font-medium">{message}</p>
            
            {details && status === 'success' && (
              <div className="text-sm text-muted-foreground space-y-1">
                {details.planName && <p>Plan: {details.planName}</p>}
                {details.amount && details.currency && (
                  <p>Amount: {details.currency.toUpperCase()} ${(details.amount / 100).toFixed(2)}</p>
                )}
                {details.nextBilling && (
                  <p>Next billing: {new Date(details.nextBilling).toLocaleDateString()}</p>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {status === 'success' && (
              <>
                <Button onClick={handleContinue} className="w-full">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Continue to Dashboard
                </Button>
                <Button onClick={() => router.push('/dashboard')} variant="outline" className="w-full">
                  <Home className="h-4 w-4 mr-2" />
                  Go to Dashboard
                </Button>
              </>
            )}

            {status === 'error' && (
              <>
                <Button onClick={handleRetry} className="w-full">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Try Again
                </Button>
                <Button onClick={handleContinue} variant="outline" className="w-full">
                  <Home className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </>
            )}

            {status === 'cancelled' && (
              <>
                <Button onClick={handleRetry} className="w-full">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Try Again
                </Button>
                <Button onClick={handleContinue} variant="outline" className="w-full">
                  <Home className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </>
            )}

            {status === 'loading' && (
              <Button disabled className="w-full">
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Verifying Payment...
              </Button>
            )}
          </div>

          {(status === 'error' || status === 'cancelled') && (
            <div className="text-xs text-muted-foreground">
              <p>Need help? Contact us at support@deskribe.ai</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

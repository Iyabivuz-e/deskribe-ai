"use client";

import React, { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  Loader2, 
  ArrowRight,
  Home,
  Sparkles,
  Download,
  CreditCard
} from 'lucide-react';

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [paymentDetails, setPaymentDetails] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    
    if (sessionId) {
      verifyPayment(sessionId);
    } else {
      setError('No payment session found');
      setLoading(false);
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
        setPaymentDetails(data.details);
      } else {
        setError(data.error || 'Payment verification failed');
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      setError('Failed to verify payment. Please contact support if you were charged.');
    } finally {
      setLoading(false);
    }
  };

  const handleContinueToDashboard = () => {
    router.push('/dashboard');
  };

  const handleDownloadInvoice = () => {
    // This would open the Stripe invoice URL
    if (paymentDetails?.subscription?.invoice_url) {
      window.open(paymentDetails.subscription.invoice_url, '_blank');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="text-center py-12">
            <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Verifying Payment...</h2>
            <p className="text-muted-foreground">Please wait while we confirm your payment</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-background to-red-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-red-200">
          <CardHeader>
            <CardTitle className="text-center text-red-600">Payment Verification Failed</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="text-red-500 mb-4">
              <CreditCard className="h-12 w-12 mx-auto" />
            </div>
            <p className="text-red-600">{error}</p>
            <div className="space-y-2">
              <Button onClick={() => router.push('/pricing')} className="w-full">
                Try Again
              </Button>
              <Button onClick={() => router.push('/dashboard')} variant="outline" className="w-full">
                Go to Dashboard
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              If you were charged but see this error, please contact support at support@deskribe.ai
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-background to-green-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg border-green-200">
        <CardHeader>
          <CardTitle className="text-center text-green-600">🎉 Payment Successful!</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="text-green-500 mb-4">
            <CheckCircle className="h-16 w-16 mx-auto" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Welcome to Premium!</h2>
            <p className="text-muted-foreground">
              Your payment has been processed successfully. You now have access to all premium features.
            </p>
          </div>

          {paymentDetails && (
            <div className="bg-green-50 p-4 rounded-lg border border-green-200 space-y-2">
              <h3 className="font-semibold text-green-800">Payment Details</h3>
              <div className="text-sm text-green-700 space-y-1">
                {paymentDetails.planName && <p><strong>Plan:</strong> {paymentDetails.planName}</p>}
                {paymentDetails.amount && paymentDetails.currency && (
                  <p><strong>Amount:</strong> {paymentDetails.currency.toUpperCase()} ${(paymentDetails.amount / 100).toFixed(2)}</p>
                )}
                {paymentDetails.nextBilling && (
                  <p><strong>Next billing:</strong> {new Date(paymentDetails.nextBilling).toLocaleDateString()}</p>
                )}
              </div>
            </div>
          )}

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-2">What's Included:</h3>
            <ul className="text-sm text-blue-700 space-y-1 text-left">
              <li className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Unlimited AI generations
              </li>
              <li className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export to multiple formats (PDF, CSV, Excel)
              </li>
              <li className="flex items-center gap-2">
                <ArrowRight className="h-4 w-4" />
                Bulk generation (up to 10 items at once)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Priority support
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <Button onClick={handleContinueToDashboard} className="w-full" size="lg">
              <ArrowRight className="h-4 w-4 mr-2" />
              Start Using Premium Features
            </Button>
            
            <div className="flex gap-2">
              <Button onClick={() => router.push('/dashboard')} variant="outline" className="flex-1">
                <Home className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
              {paymentDetails?.subscription?.invoice_url && (
                <Button onClick={handleDownloadInvoice} variant="outline" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Invoice
                </Button>
              )}
            </div>
          </div>

          <div className="text-xs text-muted-foreground">
            <p>You will receive a confirmation email shortly.</p>
            <p>Questions? Contact us at support@deskribe.ai</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

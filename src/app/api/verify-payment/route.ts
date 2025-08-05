// app/api/verify-payment/route.ts - Secure payment verification
import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(request: NextRequest) {
  try {
    // Use dynamic import to avoid server-only module issues
    const { getAuth } = await import('@clerk/nextjs/server');
    const { userId } = getAuth(request);

    if (!userId) {
      console.error('Payment verification failed: No userId found in request');
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in to continue.' },
        { status: 401 }
      );
    }

    console.log(`Payment verification request from user: ${userId}`);

    const body = await request.json();
    const { sessionId } = body;

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      );
    }

    // Import prisma
    const { default: prisma } = await import("@/lib/prisma");

    // Get user profile
    const userProfile = await prisma.userProfile.findUnique({
      where: { clerk_user_id: userId },
    });

    if (!userProfile) {
      return NextResponse.json(
        { error: 'User profile not found' },
        { status: 404 }
      );
    }

    // Retrieve the checkout session from Stripe
    let session;
    try {
      session = await stripe.checkout.sessions.retrieve(sessionId, {
        expand: ['subscription', 'payment_intent'],
      });
      if (process.env.NODE_ENV === 'development') {
        console.log(`Retrieved Stripe session ${sessionId} with status: ${session.payment_status}`);
      }
    } catch (stripeError: any) {
      console.error('Error retrieving Stripe session:', stripeError);
      return NextResponse.json(
        { error: 'Invalid payment session ID' },
        { status: 400 }
      );
    }

    // Verify the session belongs to this user
    if (session.client_reference_id !== userId) {
      console.error(`Session verification failed: session.client_reference_id (${session.client_reference_id}) !== userId (${userId})`);
      return NextResponse.json(
        { error: 'Session does not belong to this user' },
        { status: 403 }
      );
    }

    console.log(`✅ Payment verification successful for user ${userId}, session ${sessionId}`);

    // Check payment status
    if (session.payment_status !== 'paid') {
      console.log(`Payment not completed. Status: ${session.payment_status} for session ${sessionId}`);
      return NextResponse.json(
        {
          success: false,
          error: 'Payment not completed',
          status: session.payment_status
        },
        { status: 400 }
      );
    }

    // Get subscription details if available
    let subscriptionDetails = null;
    if (session.subscription) {
      // Check if subscription is already expanded or just an ID
      const subscription = typeof session.subscription === 'string'
        ? await stripe.subscriptions.retrieve(session.subscription)
        : session.subscription;
      
      subscriptionDetails = {
        id: subscription.id,
        status: subscription.status,
        current_period_start: subscription.current_period_start,
        current_period_end: subscription.current_period_end,
        plan: subscription.items.data[0]?.price,
      };

      // Ensure user is marked as premium
      await prisma.userProfile.update({
        where: { id: userProfile.id },
        data: { 
          subscription_status: 'premium',
          stripe_customer_id: session.customer as string,
        },
      });

      // Update or create subscription record
      await prisma.subscription.upsert({
        where: { stripe_subscription_id: subscription.id },
        update: {
          status: subscription.status,
          current_period_end: new Date(subscription.current_period_end * 1000),
        },
        create: {
          user_id: userProfile.id,
          stripe_subscription_id: subscription.id,
          status: subscription.status,
          current_period_end: new Date(subscription.current_period_end * 1000),
        },
      });
    }

    // Get payment details
    let paymentDetails = null;
    if (session.payment_intent) {
      const paymentIntent = typeof session.payment_intent === 'string' 
        ? await stripe.paymentIntents.retrieve(session.payment_intent)
        : session.payment_intent;

      paymentDetails = {
        id: paymentIntent.id,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        status: paymentIntent.status,
      };
    }

    // Determine plan name
    let planName = 'Premium';
    if (subscriptionDetails?.plan?.recurring) {
      const interval = subscriptionDetails.plan.recurring.interval;
      planName = interval === 'year' ? 'Premium Annual' : 'Premium Monthly';
    }

    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ Payment verified for user ${userProfile.clerk_user_id}: ${sessionId}`);
    }

    return NextResponse.json({
      success: true,
      message: `Welcome to ${planName}! Your payment was successful.`,
      details: {
        sessionId: session.id,
        paymentStatus: session.payment_status,
        planName,
        amount: paymentDetails?.amount,
        currency: paymentDetails?.currency,
        nextBilling: subscriptionDetails?.current_period_end 
          ? new Date(subscriptionDetails.current_period_end * 1000).toISOString()
          : null,
        subscription: subscriptionDetails,
        payment: paymentDetails,
      },
    });

  } catch (error: any) {
    console.error('Payment verification error:', error);
    
    // Handle specific Stripe errors
    if (error.type === 'StripeInvalidRequestError') {
      return NextResponse.json(
        { error: 'Invalid payment session' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to verify payment' },
      { status: 500 }
    );
  }
}

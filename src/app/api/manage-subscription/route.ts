// app/api/manage-subscription/route.ts - Production-ready subscription management
import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { getAuth } from '@clerk/nextjs/server';
import { emailService } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const { userId } = getAuth(request);

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in to continue.' },
        { status: 401 }
      );
    }

    // Import prisma
    const { default: prisma } = await import("@/lib/prisma");

    // Get user profile from database
    const userProfile = await prisma.userProfile.findUnique({
      where: { clerk_user_id: userId },
      include: { subscriptions: true }
    });

    if (!userProfile) {
      return NextResponse.json(
        { error: 'User profile not found. Please try signing in again.' },
        { status: 404 }
      );
    }

    const body = await request.json();
    const { action, subscriptionId } = body;

    switch (action) {
      case 'cancel':
        return await handleCancelSubscription(userProfile, subscriptionId, prisma);

      case 'reactivate':
        return await handleReactivateSubscription(userProfile, subscriptionId, prisma);

      case 'update_payment_method':
        return await handleUpdatePaymentMethod(userProfile);

      case 'get_billing_portal':
        return await handleGetBillingPortal(userProfile);

      case 'request_refund':
        return await handleRequestRefund(userProfile, body.paymentIntentId, body.reason);

      default:
        return await handleGetBillingPortal(userProfile); // Default to billing portal for backward compatibility
    }

  } catch (error) {
    console.error('Subscription management error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function handleCancelSubscription(userProfile: any, subscriptionId: string | undefined, prisma: any) {
  try {
    if (!userProfile.stripe_customer_id) {
      return NextResponse.json(
        { error: 'No active subscription found' },
        { status: 400 }
      );
    }

    // Get active subscription
    const subscriptions = await stripe.subscriptions.list({
      customer: userProfile.stripe_customer_id,
      status: 'active',
      limit: 1,
    });

    if (subscriptions.data.length === 0) {
      return NextResponse.json(
        { error: 'No active subscription found' },
        { status: 400 }
      );
    }

    const subscription = subscriptions.data[0];

    // Cancel subscription at period end (graceful cancellation)
    const cancelledSubscription = await stripe.subscriptions.update(subscription.id, {
      cancel_at_period_end: true,
      metadata: {
        ...subscription.metadata,
        cancelled_by_user: 'true',
        cancellation_date: new Date().toISOString(),
      }
    });

    // Update database
    await prisma.subscription.updateMany({
      where: {
        user_id: userProfile.id,
        stripe_subscription_id: subscription.id
      },
      data: {
        status: 'cancelled',
      }
    });

    console.log(`✅ Subscription cancelled for user ${userProfile.clerk_user_id}`);

    return NextResponse.json({
      success: true,
      message: 'Subscription cancelled successfully. You will retain access until the end of your billing period.',
      subscription: {
        id: cancelledSubscription.id,
        cancel_at_period_end: cancelledSubscription.cancel_at_period_end,
        current_period_end: new Date(cancelledSubscription.current_period_end * 1000),
      }
    });

  } catch (error) {
    console.error('Error cancelling subscription:', error);
    return NextResponse.json(
      { error: 'Failed to cancel subscription' },
      { status: 500 }
    );
  }
}

async function handleReactivateSubscription(userProfile: any, subscriptionId: string | undefined, prisma: any) {
  try {
    if (!userProfile.stripe_customer_id) {
      return NextResponse.json(
        { error: 'No customer found' },
        { status: 400 }
      );
    }

    // Get cancelled subscription
    const subscriptions = await stripe.subscriptions.list({
      customer: userProfile.stripe_customer_id,
      status: 'active',
      limit: 1,
    });

    if (subscriptions.data.length === 0) {
      return NextResponse.json(
        { error: 'No subscription found to reactivate' },
        { status: 400 }
      );
    }

    const subscription = subscriptions.data[0];

    if (!subscription.cancel_at_period_end) {
      return NextResponse.json(
        { error: 'Subscription is not scheduled for cancellation' },
        { status: 400 }
      );
    }

    // Reactivate subscription
    const reactivatedSubscription = await stripe.subscriptions.update(subscription.id, {
      cancel_at_period_end: false,
      metadata: {
        ...subscription.metadata,
        reactivated_by_user: 'true',
        reactivation_date: new Date().toISOString(),
      }
    });

    // Update database
    await prisma.subscription.updateMany({
      where: {
        user_id: userProfile.id,
        stripe_subscription_id: subscription.id
      },
      data: {
        status: 'active',
      }
    });

    console.log(`✅ Subscription reactivated for user ${userProfile.clerk_user_id}`);

    return NextResponse.json({
      success: true,
      message: 'Subscription reactivated successfully!',
      subscription: {
        id: reactivatedSubscription.id,
        cancel_at_period_end: reactivatedSubscription.cancel_at_period_end,
        current_period_end: new Date(reactivatedSubscription.current_period_end * 1000),
      }
    });

  } catch (error) {
    console.error('Error reactivating subscription:', error);
    return NextResponse.json(
      { error: 'Failed to reactivate subscription' },
      { status: 500 }
    );
  }
}

async function handleUpdatePaymentMethod(userProfile: any) {
  try {
    if (!userProfile.stripe_customer_id) {
      return NextResponse.json(
        { error: 'No customer found' },
        { status: 400 }
      );
    }

    // Create a setup intent for updating payment method
    const setupIntent = await stripe.setupIntents.create({
      customer: userProfile.stripe_customer_id,
      usage: 'off_session',
      metadata: {
        clerk_user_id: userProfile.clerk_user_id,
        purpose: 'update_payment_method',
      }
    });

    return NextResponse.json({
      success: true,
      client_secret: setupIntent.client_secret,
      setup_intent_id: setupIntent.id,
    });

  } catch (error) {
    console.error('Error creating setup intent:', error);
    return NextResponse.json(
      { error: 'Failed to create payment method update session' },
      { status: 500 }
    );
  }
}

async function handleGetBillingPortal(userProfile: any) {
  try {
    if (!userProfile.stripe_customer_id) {
      return NextResponse.json(
        { error: 'No customer found' },
        { status: 400 }
      );
    }

    // Create billing portal session
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: userProfile.stripe_customer_id,
      return_url: `${process.env.NEXT_PUBLIC_URL}/dashboard?tab=billing`,
    });

    return NextResponse.json({
      success: true,
      url: portalSession.url,
    });

  } catch (error) {
    console.error('Error creating billing portal session:', error);
    return NextResponse.json(
      { error: 'Failed to create billing portal session' },
      { status: 500 }
    );
  }
}

async function handleRequestRefund(userProfile: any, paymentIntentId: string, reason?: string) {
  try {
    if (!paymentIntentId) {
      return NextResponse.json(
        { error: 'Payment intent ID is required' },
        { status: 400 }
      );
    }

    // Get payment intent
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.customer !== userProfile.stripe_customer_id) {
      return NextResponse.json(
        { error: 'Payment not found for this customer' },
        { status: 403 }
      );
    }

    // Create refund
    const refund = await stripe.refunds.create({
      payment_intent: paymentIntentId,
      reason: 'requested_by_customer',
      metadata: {
        clerk_user_id: userProfile.clerk_user_id,
        refund_reason: reason || 'Customer request',
        refund_date: new Date().toISOString(),
      }
    });

    // Get customer for email
    const customer = await stripe.customers.retrieve(userProfile.stripe_customer_id) as any;

    // Send refund confirmation email
    if (customer.email && !customer.deleted) {
      await emailService.sendRefundProcessedEmail(
        customer.email,
        customer.name || 'Valued Customer',
        refund.amount,
        refund.currency,
        reason
      );
    }

    console.log(`✅ Refund processed for user ${userProfile.clerk_user_id}: ${refund.id}`);

    return NextResponse.json({
      success: true,
      message: 'Refund processed successfully. You will see the refund in your account within 5-10 business days.',
      refund: {
        id: refund.id,
        amount: refund.amount,
        currency: refund.currency,
        status: refund.status,
      }
    });

  } catch (error) {
    console.error('Error processing refund:', error);
    return NextResponse.json(
      { error: 'Failed to process refund' },
      { status: 500 }
    );
  }
}
// // app/api/webhooks/stripe/route.ts
// import { NextRequest, NextResponse } from 'next/server';
// import { stripe } from '@/lib/stripe';
// import { PrismaClient } from '@/generated/prisma';
// import Stripe from 'stripe';

// const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

// export async function POST(request: NextRequest) {
//   const body = await request.text();
//   const signature = request.headers.get('stripe-signature')!;

//   let event: Stripe.Event;

//   try {
//     event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
//   } catch (error) {
//     console.error('Webhook signature verification failed:', error);
//     return NextResponse.json(
//       { error: 'Invalid signature' },
//       { status: 400 }
//     );
//   }

//   const prisma = new PrismaClient();

//   try {
//     switch (event.type) {
//       case 'checkout.session.completed': {
//         const session = event.data.object as Stripe.Checkout.Session;
//         await handleCheckoutCompleted(session, prisma);
//         break;
//       }

//       case 'customer.subscription.created': {
//         const subscription = event.data.object as Stripe.Subscription;
//         await handleSubscriptionCreated(subscription, prisma);
//         break;
//       }

//       case 'customer.subscription.updated': {
//         const subscription = event.data.object as Stripe.Subscription;
//         await handleSubscriptionUpdated(subscription, prisma);
//         break;
//       }

//       case 'customer.subscription.deleted': {
//         const subscription = event.data.object as Stripe.Subscription;
//         await handleSubscriptionDeleted(subscription, prisma);
//         break;
//       }

//       case 'invoice.payment_succeeded': {
//         const invoice = event.data.object as Stripe.Invoice;
//         await handlePaymentSucceeded(invoice, prisma);
//         break;
//       }

//       case 'invoice.payment_failed': {
//         const invoice = event.data.object as Stripe.Invoice;
//         await handlePaymentFailed(invoice, prisma);
//         break;
//       }

//       default:
//         console.log(`Unhandled event type: ${event.type}`);
//     }

//     return NextResponse.json({ received: true });

//   } catch (error) {
//     console.error('Webhook handler error:', error);
//     return NextResponse.json(
//       { error: 'Webhook handler failed' },
//       { status: 500 }
//     );
//   } finally {
//     await prisma.$disconnect();
//   }
// }

// async function handleCheckoutCompleted(
//   session: Stripe.Checkout.Session,
//   prisma: PrismaClient
// ) {
//   console.log('Processing checkout.session.completed:', session.id);

//   if (session.mode === 'subscription' && session.subscription) {
//     const subscription = await stripe.subscriptions.retrieve(
//       session.subscription as string
//     );

//     const clerkUserId = session.metadata?.clerk_user_id;
//     if (!clerkUserId) {
//       throw new Error('No clerk_user_id in session metadata');
//     }

//     // ✅ Find user by clerk_user_id and get their internal ID
//     const userProfile = await prisma.userProfile.findUnique({
//       where: { clerk_user_id: clerkUserId }
//     });

//     if (!userProfile) {
//       throw new Error(`User profile not found for clerk_user_id: ${clerkUserId}`);
//     }

//     // ✅ Update user profile with correct field names
//     await prisma.userProfile.update({
//       where: { clerk_user_id: clerkUserId },
//       data: {
//         subscription_status: 'premium',
//         stripe_customer_id: session.customer as string,
//       },
//     });

//     // ✅ Create subscription record using the user's internal ID
//     await prisma.subscription.upsert({
//       where: { stripe_subscription_id: subscription.id },
//       update: {
//         status: subscription.status,
//         current_period_end: new Date(subscription.current_period_end * 1000),
//       },
//       create: {
//         user_id: userProfile.id, // ✅ Use the internal ID, not clerk_user_id
//         stripe_subscription_id: subscription.id,
//         status: subscription.status,
//         current_period_end: new Date(subscription.current_period_end * 1000),
//       },
//     });

//     console.log(`✅ User ${clerkUserId} upgraded to premium`);
//   }
// }

// async function handleSubscriptionCreated(
//   subscription: Stripe.Subscription,
//   prisma: PrismaClient
// ) {
//   console.log('Processing customer.subscription.created:', subscription.id);

//   const clerkUserId = subscription.metadata?.clerk_user_id;
//   if (!clerkUserId) {
//     console.warn('No clerk_user_id in subscription metadata');
//     return;
//   }

//   // ✅ Find user by clerk_user_id
//   const userProfile = await prisma.userProfile.findUnique({
//     where: { clerk_user_id: clerkUserId }
//   });

//   if (!userProfile) {
//     console.error(`User profile not found for clerk_user_id: ${clerkUserId}`);
//     return;
//   }

//   await prisma.subscription.upsert({
//     where: { stripe_subscription_id: subscription.id },
//     update: {
//       status: subscription.status,
//       current_period_end: new Date(subscription.current_period_end * 1000),
//     },
//     create: {
//       user_id: userProfile.id, // ✅ Use internal ID
//       stripe_subscription_id: subscription.id,
//       status: subscription.status,
//       current_period_end: new Date(subscription.current_period_end * 1000),
//     },
//   });
// }

// async function handleSubscriptionUpdated(
//   subscription: Stripe.Subscription,
//   prisma: PrismaClient
// ) {
//   console.log('Processing customer.subscription.updated:', subscription.id);

//   const clerkUserId = subscription.metadata?.clerk_user_id;
//   if (!clerkUserId) return;

//   // ✅ Update subscription record
//   await prisma.subscription.update({
//     where: { stripe_subscription_id: subscription.id },
//     data: {
//       status: subscription.status,
//       current_period_end: new Date(subscription.current_period_end * 1000),
//     },
//   });

//   // ✅ Update user profile status
//   const subscriptionStatus = subscription.status === 'active' ? 'premium' : 'free';
//   await prisma.userProfile.update({
//     where: { clerk_user_id: clerkUserId },
//     data: { subscription_status: subscriptionStatus },
//   });
// }

// async function handleSubscriptionDeleted(
//   subscription: Stripe.Subscription,
//   prisma: PrismaClient
// ) {
//   console.log('Processing customer.subscription.deleted:', subscription.id);

//   const clerkUserId = subscription.metadata?.clerk_user_id;
//   if (!clerkUserId) return;

//   // ✅ Update subscription status
//   await prisma.subscription.update({
//     where: { stripe_subscription_id: subscription.id },
//     data: { status: 'cancelled' },
//   });

//   // ✅ Downgrade user to free
//   await prisma.userProfile.update({
//     where: { clerk_user_id: clerkUserId },
//     data: { subscription_status: 'free' },
//   });

//   console.log(`❌ User ${clerkUserId} subscription cancelled`);
// }

// async function handlePaymentSucceeded(
//   invoice: Stripe.Invoice,
//   prisma: PrismaClient
// ) {
//   console.log('Processing invoice.payment_succeeded:', invoice.id);
  
//   if (invoice.subscription) {
//     const subscription = await stripe.subscriptions.retrieve(
//       invoice.subscription as string
//     );
    
//     const clerkUserId = subscription.metadata?.clerk_user_id;
//     if (clerkUserId) {
//       // ✅ Ensure user is marked as premium
//       await prisma.userProfile.update({
//         where: { clerk_user_id: clerkUserId },
//         data: { subscription_status: 'premium' },
//       });
//     }
//   }
// }

// async function handlePaymentFailed(
//   invoice: Stripe.Invoice,
//   prisma: PrismaClient
// ) {
//   console.log('Processing invoice.payment_failed:', invoice.id);
  
//   // You might want to send an email or notification here
//   // For now, we'll let Stripe handle the retry logic
// }


// app/api/webhooks/stripe/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { PrismaClient } from '@/generated/prisma';
import { emailService } from '@/lib/email';
import Stripe from 'stripe';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature')!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    console.error('Webhook signature verification failed:', error);
    return NextResponse.json(
      { error: 'Invalid signature' },
      { status: 400 }
    );
  }

  const prisma = new PrismaClient();

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutCompleted(session, prisma);
        break;
      }

      case 'customer.subscription.created': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionCreated(subscription, prisma);
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionUpdated(subscription, prisma);
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionDeleted(subscription, prisma);
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice;
        await handlePaymentSucceeded(invoice, prisma);
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        await handlePaymentFailed(invoice, prisma);
        break;
      }

      case 'charge.dispute.created': {
        const dispute = event.data.object as Stripe.Dispute;
        await handleChargeDispute(dispute, prisma);
        break;
      }

      case 'customer.subscription.trial_will_end': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleTrialWillEnd(subscription, prisma);
        break;
      }

      case 'invoice.payment_action_required': {
        const invoice = event.data.object as Stripe.Invoice;
        await handlePaymentActionRequired(invoice, prisma);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });

  } catch (error) {
    console.error('Webhook handler error:', error);
    // Return 500 so Stripe retries the webhook
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// Helper function to find user by multiple methods
async function findUserProfile(
  clerkUserId: string | undefined,
  stripeCustomerId: string,
  prisma: PrismaClient
) {
  // Try to find by clerk_user_id first
  if (clerkUserId) {
    const userProfile = await prisma.userProfile.findUnique({
      where: { clerk_user_id: clerkUserId }
    });
    if (userProfile) return userProfile;
  }

  // Fallback: find by stripe_customer_id
  const userProfile = await prisma.userProfile.findFirst({
    where: { stripe_customer_id: stripeCustomerId }
  });

  if (!userProfile) {
    throw new Error(
      `User profile not found for clerk_user_id: ${clerkUserId} or stripe_customer_id: ${stripeCustomerId}`
    );
  }

  return userProfile;
}

// Helper function to update subscription status with transaction
async function updateUserSubscriptionStatus(
  userProfile: any,
  subscription: Stripe.Subscription,
  prisma: PrismaClient
) {
  const subscriptionStatus = subscription.status === 'active' ? 'premium' : 'free';
  
  await prisma.$transaction(async (tx) => {
    // Update user profile
    await tx.userProfile.update({
      where: { id: userProfile.id },
      data: { 
        subscription_status: subscriptionStatus,
        stripe_customer_id: subscription.customer as string,
      },
    });

    // Upsert subscription record
    await tx.subscription.upsert({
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
  });

  console.log(`✅ User ${userProfile.clerk_user_id} subscription status updated to: ${subscriptionStatus}`);
}

async function handleCheckoutCompleted(
  session: Stripe.Checkout.Session,
  prisma: PrismaClient
) {
  console.log('Processing checkout.session.completed:', session.id);

  try {
    if (session.mode === 'subscription' && session.subscription) {
      const subscription = await stripe.subscriptions.retrieve(
        session.subscription as string
      );

      const clerkUserId = session.metadata?.clerk_user_id;
      const stripeCustomerId = session.customer as string;

      // Find user with fallback methods
      const userProfile = await findUserProfile(clerkUserId, stripeCustomerId, prisma);

      // Update subscription status using transaction
      await updateUserSubscriptionStatus(userProfile, subscription, prisma);

      console.log(`✅ Checkout completed for user ${userProfile.clerk_user_id}`);
    }
  } catch (error) {
    console.error('Error in handleCheckoutCompleted:', error);
    throw error; // Re-throw to trigger webhook retry
  }
}

async function handleSubscriptionCreated(
  subscription: Stripe.Subscription,
  prisma: PrismaClient
) {
  console.log('Processing customer.subscription.created:', subscription.id);

  try {
    const clerkUserId = subscription.metadata?.clerk_user_id;
    const stripeCustomerId = subscription.customer as string;

    // Find user with fallback methods
    const userProfile = await findUserProfile(clerkUserId, stripeCustomerId, prisma);

    // Update subscription status using transaction
    await updateUserSubscriptionStatus(userProfile, subscription, prisma);

    console.log(`✅ Subscription created for user ${userProfile.clerk_user_id}`);
  } catch (error) {
    console.error('Error in handleSubscriptionCreated:', error);
    throw error; // Re-throw to trigger webhook retry
  }
}

async function handleSubscriptionUpdated(
  subscription: Stripe.Subscription,
  prisma: PrismaClient
) {
  console.log('Processing customer.subscription.updated:', subscription.id);

  try {
    const clerkUserId = subscription.metadata?.clerk_user_id;
    const stripeCustomerId = subscription.customer as string;

    // Find user with fallback methods
    const userProfile = await findUserProfile(clerkUserId, stripeCustomerId, prisma);

    // Update subscription status using transaction
    await updateUserSubscriptionStatus(userProfile, subscription, prisma);

    console.log(`✅ Subscription updated for user ${userProfile.clerk_user_id}`);
  } catch (error) {
    console.error('Error in handleSubscriptionUpdated:', error);
    throw error; // Re-throw to trigger webhook retry
  }
}

async function handleSubscriptionDeleted(
  subscription: Stripe.Subscription,
  prisma: PrismaClient
) {
  console.log('Processing customer.subscription.deleted:', subscription.id);

  try {
    const clerkUserId = subscription.metadata?.clerk_user_id;
    const stripeCustomerId = subscription.customer as string;

    // Find user with fallback methods
    const userProfile = await findUserProfile(clerkUserId, stripeCustomerId, prisma);

    // Get customer details for email
    const customer = await stripe.customers.retrieve(stripeCustomerId) as Stripe.Customer;

    // Determine plan name and end date
    const planName = subscription.items.data[0]?.price.recurring?.interval === 'year'
      ? 'Premium Annual'
      : 'Premium Monthly';
    const endDate = new Date(subscription.current_period_end * 1000);

    await prisma.$transaction(async (tx) => {
      // Update subscription status
      await tx.subscription.update({
        where: { stripe_subscription_id: subscription.id },
        data: { status: 'cancelled' },
      });

      // Downgrade user to free
      await tx.userProfile.update({
        where: { id: userProfile.id },
        data: { subscription_status: 'free' },
      });
    });

    // Send subscription cancelled email
    if (customer.email && !customer.deleted) {
      await emailService.sendSubscriptionCancelledEmail(
        customer.email,
        customer.name || 'Valued Customer',
        planName,
        endDate
      );
    }

    console.log(`❌ User ${userProfile.clerk_user_id} subscription cancelled`);
  } catch (error) {
    console.error('Error in handleSubscriptionDeleted:', error);
    throw error; // Re-throw to trigger webhook retry
  }
}

async function handlePaymentSucceeded(
  invoice: Stripe.Invoice,
  prisma: PrismaClient
) {
  console.log('Processing invoice.payment_succeeded:', invoice.id);

  try {
    if (invoice.subscription) {
      const subscription = await stripe.subscriptions.retrieve(
        invoice.subscription as string
      );

      const clerkUserId = subscription.metadata?.clerk_user_id;
      const stripeCustomerId = subscription.customer as string;

      // Find user with fallback methods
      const userProfile = await findUserProfile(clerkUserId, stripeCustomerId, prisma);

      // Ensure user is marked as premium on successful payment
      await prisma.userProfile.update({
        where: { id: userProfile.id },
        data: { subscription_status: 'premium' },
      });

      // Get customer details for email
      const customer = await stripe.customers.retrieve(stripeCustomerId) as Stripe.Customer;

      // Determine plan name and next billing date
      const planName = subscription.items.data[0]?.price.recurring?.interval === 'year'
        ? 'Premium Annual'
        : 'Premium Monthly';
      const nextBillingDate = new Date(subscription.current_period_end * 1000);

      // Send payment success email
      if (customer.email && !customer.deleted) {
        await emailService.sendPaymentSuccessEmail(
          customer.email,
          customer.name || 'Valued Customer',
          invoice.amount_paid,
          invoice.currency,
          planName,
          nextBillingDate
        );
      }

      console.log(`✅ Payment succeeded for user ${userProfile.clerk_user_id}`);
    }
  } catch (error) {
    console.error('Error in handlePaymentSucceeded:', error);
    throw error; // Re-throw to trigger webhook retry
  }
}

async function handlePaymentFailed(
  invoice: Stripe.Invoice,
  prisma: PrismaClient
) {
  console.log('Processing invoice.payment_failed:', invoice.id);

  try {
    if (invoice.subscription) {
      const subscription = await stripe.subscriptions.retrieve(
        invoice.subscription as string
      );

      const clerkUserId = subscription.metadata?.clerk_user_id;
      const stripeCustomerId = subscription.customer as string;

      // Find user with fallback methods
      const userProfile = await findUserProfile(clerkUserId, stripeCustomerId, prisma);

      // Get customer details for email
      const customer = await stripe.customers.retrieve(stripeCustomerId) as Stripe.Customer;

      // Determine plan name and retry date
      const planName = subscription.items.data[0]?.price.recurring?.interval === 'year'
        ? 'Premium Annual'
        : 'Premium Monthly';

      // Calculate next retry date (Stripe typically retries after 3 days)
      const retryDate = new Date();
      retryDate.setDate(retryDate.getDate() + 3);

      // Send payment failed email
      if (customer.email && !customer.deleted) {
        await emailService.sendPaymentFailedEmail(
          customer.email,
          customer.name || 'Valued Customer',
          invoice.amount_due,
          invoice.currency,
          planName,
          retryDate
        );
      }

      console.log(`❌ Payment failed for user ${userProfile.clerk_user_id}`);
      // Note: We don't automatically downgrade on first payment failure
      // Let Stripe handle retry logic first
    }
  } catch (error) {
    console.error('Error in handlePaymentFailed:', error);
    // Don't throw here - payment failures are expected sometimes
  }
}

async function handleChargeDispute(
  dispute: Stripe.Dispute,
  prisma: PrismaClient
) {
  console.log('Processing charge.dispute.created:', dispute.id);

  try {
    // Log dispute for manual review
    console.log(`🚨 Dispute created: ${dispute.id}, Amount: ${dispute.amount}, Reason: ${dispute.reason}`);

    // You could implement additional logic here:
    // - Send notification to admin
    // - Log to monitoring system
    // - Create support ticket

  } catch (error) {
    console.error('Error in handleChargeDispute:', error);
    // Don't throw - disputes need manual handling anyway
  }
}

async function handleTrialWillEnd(
  subscription: Stripe.Subscription,
  prisma: PrismaClient
) {
  console.log('Processing customer.subscription.trial_will_end:', subscription.id);

  try {
    const clerkUserId = subscription.metadata?.clerk_user_id;
    const stripeCustomerId = subscription.customer as string;

    // Find user with fallback methods
    const userProfile = await findUserProfile(clerkUserId, stripeCustomerId, prisma);
    const customer = await stripe.customers.retrieve(stripeCustomerId) as Stripe.Customer;

    // Send trial ending notification (you can implement this email template)
    console.log(`⏰ Trial ending soon for user ${userProfile.clerk_user_id}`);

  } catch (error) {
    console.error('Error in handleTrialWillEnd:', error);
    // Don't throw - this is just a notification
  }
}

async function handlePaymentActionRequired(
  invoice: Stripe.Invoice,
  prisma: PrismaClient
) {
  console.log('Processing invoice.payment_action_required:', invoice.id);

  try {
    if (invoice.subscription) {
      const subscription = await stripe.subscriptions.retrieve(
        invoice.subscription as string
      );

      const clerkUserId = subscription.metadata?.clerk_user_id;
      const stripeCustomerId = subscription.customer as string;

      // Find user with fallback methods
      const userProfile = await findUserProfile(clerkUserId, stripeCustomerId, prisma);

      console.log(`🔐 Payment action required for user ${userProfile.clerk_user_id}`);

      // You could send an email notification here about 3D Secure or other payment actions
    }
  } catch (error) {
    console.error('Error in handlePaymentActionRequired:', error);
    // Don't throw - this is just a notification
  }
}
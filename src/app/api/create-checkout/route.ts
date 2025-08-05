// // app/api/create-checkout/route.ts
// import { NextRequest, NextResponse } from 'next/server';
// import { stripe } from '@/lib/stripe';
// import getCurrentUserProfile from '@/lib/auth';
// import { getOrCreateStripeCustomer } from '@/lib/stripe-utils';
// import { STRIPE_PRICE_IDS } from '@/lib/plans';
// import { useUserProfile } from '@/hooks/useUserProfile';

// export async function POST(request: NextRequest) {
//   try {
//     // Get authenticated user profile
//     const userProfile = await getCurrentUserProfile()
    
//     if (!userProfile) {
//       return NextResponse.json(
//         { error: 'Unauthorized. Please sign in to continue.' }, 
//         { status: 401 }
//       );
//     }

//     // Parse request body
//     const body = await request.json();
//     const { priceId, billingCycle = 'monthly' } = body;

//     // Validate price ID
//     const validPriceIds = Object.values(STRIPE_PRICE_IDS);
//     if (!priceId || !validPriceIds.includes(priceId)) {
//       return NextResponse.json(
//         { error: 'Invalid price ID provided' },
//         { status: 400 }
//       );
//     }

//     // Check if user already has active subscription
//     if (userProfile.subscription_status === 'premium') {
//       return NextResponse.json(
//         { error: 'User already has an active premium subscription' },
//         { status: 400 }
//       );
//     }

//     // Get or create Stripe customer
//     const customerId = await getOrCreateStripeCustomer(userProfile);

//     // Create checkout session
//     const session = await stripe.checkout.sessions.create({
//       customer: customerId,
//       line_items: [
//         {
//           price: priceId,
//           quantity: 1,
//         },
//       ],
//       mode: 'subscription',
//       success_url: `${process.env.NEXT_PUBLIC_URL}/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`,
//       cancel_url: `${process.env.NEXT_PUBLIC_URL}/upgrade?canceled=true`,
//       allow_promotion_codes: true,
//       billing_address_collection: 'required',
//       customer_update: {
//         address: 'auto',
//         name: 'auto',
//       },
//       metadata: {
//         clerk_user_id: userProfile.clerk_user_id,
//         user_profile_id: userProfile.id,
//         billing_cycle: billingCycle,
//       },
//       subscription_data: {
//         metadata: {
//           clerk_user_id: userProfile.clerk_user_id,
//           user_profile_id: userProfile.id,
//         },
//       },
//       // Add trial period if needed
//       // subscription_data: {
//       //   trial_period_days: 7,
//       // },
//     });

//     return NextResponse.json({ 
//       sessionId: session.id,
//       url: session.url 
//     });

//   } catch (error) {
//     console.error('Checkout session creation error:', error);
    
//     if (error instanceof Error) {
//       return NextResponse.json(
//         { error: `Failed to create checkout session: ${error.message}` },
//         { status: 500 }
//       );
//     }

//     return NextResponse.json(
//       { error: 'Internal server error' },
//       { status: 500 }
//     );
//   }
// }


// app/api/create-checkout/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { getOrCreateStripeCustomer } from '@/lib/stripe-utils';
import { STRIPE_PRICE_IDS } from '@/lib/plans';
import { rateLimit, rateLimiters } from '@/lib/rate-limit';

export async function POST(request: NextRequest) {
  try {
    // Use getAuth from request instead of getCurrentUserProfile to avoid server-only issues
    const { getAuth } = await import("@clerk/nextjs/server");
    const { userId } = getAuth(request);

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in to continue.' },
        { status: 401 }
      );
    }

    // Apply rate limiting for payment endpoints
    const rateLimitResult = await rateLimit(request, rateLimiters.payment, `user:${userId}`);

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: "Too many payment attempts. Please try again later.",
          limit: rateLimitResult.limit,
          remaining: rateLimitResult.remaining,
          reset: rateLimitResult.reset
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': rateLimitResult.reset.toISOString(),
          }
        }
      );
    }

    // Get user profile from database
    const { default: prisma } = await import("@/lib/prisma");
    const userProfile = await prisma.userProfile.findUnique({
      where: { clerk_user_id: userId }
    });

    if (!userProfile) {
      return NextResponse.json(
        { error: 'User profile not found. Please try signing in again.' },
        { status: 404 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { priceId, billingCycle = 'monthly' } = body;

    // Validate price ID
    const validPriceIds = Object.values(STRIPE_PRICE_IDS);
    if (!priceId || !validPriceIds.includes(priceId)) {
      return NextResponse.json(
        { error: 'Invalid price ID provided' },
        { status: 400 }
      );
    }

    // Check if user already has active subscription
    if (userProfile.subscription_status === 'premium') {
      return NextResponse.json(
        { error: 'User already has an active premium subscription' },
        { status: 400 }
      );
    }

    // Get or create Stripe customer
    const customerId = await getOrCreateStripeCustomer(userProfile);

    // Create checkout session with comprehensive metadata
    const session = await stripe.checkout.sessions.create({
      customer: customerId, // Use existing customer ID (don't use customer_email when customer is specified)
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/payment/failed?cancelled=true&reason=Payment cancelled by user`,
      allow_promotion_codes: true,
      billing_address_collection: 'required',
      customer_update: {
        address: 'auto',
        name: 'auto',
      },
      client_reference_id: userProfile.clerk_user_id, // For verification
      // Enhanced metadata for webhook processing
      metadata: {
        clerk_user_id: userProfile.clerk_user_id,
        user_profile_id: userProfile.id,
        billing_cycle: billingCycle,
        user_email: userProfile.email, // Backup identifier
      },
      subscription_data: {
        metadata: {
          clerk_user_id: userProfile.clerk_user_id,
          user_profile_id: userProfile.id,
          user_email: userProfile.email, // Backup identifier
        },
      },
    });

    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ Checkout session created for user ${userProfile.clerk_user_id}: ${session.id}`);
    }

    return NextResponse.json({ 
      sessionId: session.id,
      url: session.url 
    });

  } catch (error) {
    console.error('Checkout session creation error:', error);
    
    if (error instanceof Error) {
      return NextResponse.json(
        { error: `Failed to create checkout session: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
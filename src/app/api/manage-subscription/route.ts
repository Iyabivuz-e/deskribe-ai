// import { useUserProfile } from "@/hooks/useUserProfile";
import { stripe } from "@/lib/stripe";
import { NextRequest, NextResponse } from "next/server";

// app/api/manage-subscription/route.ts
export async function POST(request: NextRequest) {
  try {
    // Use getAuth from request instead of auth() to avoid server-only issues
    const { getAuth } = await import("@clerk/nextjs/server");
    const { userId } = getAuth(request);

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Import prisma
    const { default: prisma } = await import("@/lib/prisma");

    // Find user profile
    const userProfile = await prisma.userProfile.findUnique({
      where: { clerk_user_id: userId }
    });

    if (!userProfile || !userProfile.stripe_customer_id) {
      return NextResponse.json(
        { error: 'No subscription found' },
        { status: 404 }
      );
    }

    // Create customer portal session
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: userProfile.stripe_customer_id,
      return_url: `${process.env.NEXT_PUBLIC_URL}/dashboard?tab=billing`,
    });

    return NextResponse.json({ 
      url: portalSession.url 
    });

  } catch (error) {
    console.error('Customer portal creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create customer portal session' },
      { status: 500 }
    );
  }
}
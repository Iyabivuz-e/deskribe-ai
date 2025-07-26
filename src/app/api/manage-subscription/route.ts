import { useUserProfile } from "@/hooks/useUserProfile";
import getCurrentUserProfile from "@/lib/auth";
import { stripe } from "@/lib/stripe";
import { NextRequest, NextResponse } from "next/server";

// app/api/manage-subscription/route.ts
export async function POST(request: NextRequest) {
  try {
        const userProfile = await getCurrentUserProfile()
    
    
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
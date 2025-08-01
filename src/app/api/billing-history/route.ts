// app/api/billing-history/route.ts - Secure billing history API
import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { getAuth } from '@clerk/nextjs/server';

export async function GET(request: NextRequest) {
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
    });

    if (!userProfile) {
      return NextResponse.json(
        { error: 'User profile not found. Please try signing in again.' },
        { status: 404 }
      );
    }

    if (!userProfile.stripe_customer_id) {
      return NextResponse.json({
        success: true,
        invoices: [],
        message: 'No billing history available'
      });
    }

    // Fetch invoices from Stripe
    const invoices = await stripe.invoices.list({
      customer: userProfile.stripe_customer_id,
      limit: 50, // Limit to last 50 invoices
      expand: ['data.subscription', 'data.payment_intent'],
    });

    // Format invoices for frontend
    const formattedInvoices = invoices.data.map((invoice) => ({
      id: invoice.id,
      amount_paid: invoice.amount_paid,
      amount_due: invoice.amount_due,
      currency: invoice.currency,
      status: invoice.status,
      created: invoice.created,
      invoice_pdf: invoice.invoice_pdf,
      hosted_invoice_url: invoice.hosted_invoice_url,
      description: invoice.description || getInvoiceDescription(invoice),
      subscription: invoice.subscription,
      payment_intent: invoice.payment_intent,
      period_start: invoice.period_start,
      period_end: invoice.period_end,
    }));

    console.log(`✅ Billing history fetched for user ${userProfile.clerk_user_id}: ${formattedInvoices.length} invoices`);

    return NextResponse.json({
      success: true,
      invoices: formattedInvoices,
    });

  } catch (error) {
    console.error('Billing history error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch billing history' },
      { status: 500 }
    );
  }
}

function getInvoiceDescription(invoice: any): string {
  // Generate a user-friendly description based on invoice data
  if (invoice.lines?.data?.length > 0) {
    const lineItem = invoice.lines.data[0];
    if (lineItem.price?.recurring) {
      const interval = lineItem.price.recurring.interval;
      const intervalCount = lineItem.price.recurring.interval_count;
      
      if (interval === 'month') {
        return intervalCount === 1 ? 'Premium Monthly Subscription' : `Premium ${intervalCount}-Month Subscription`;
      } else if (interval === 'year') {
        return intervalCount === 1 ? 'Premium Annual Subscription' : `Premium ${intervalCount}-Year Subscription`;
      }
    }
    
    return lineItem.description || 'Premium Subscription';
  }
  
  return 'Deskribe AI Premium';
}

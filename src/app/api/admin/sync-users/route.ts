""

// app/api/admin/sync-users/route.ts
// This is a utility endpoint to fix existing users who might be stuck in freemium
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@/generated/prisma';
import { syncUserWithStripe } from '@/lib/stripe-utils';

export async function POST(request: NextRequest) {
  // Add authentication check for admin access
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.ADMIN_SECRET_KEY}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const prisma = new PrismaClient();
  
  try {
    const body = await request.json();
    const { clerkUserId, syncAll = false } = body;

    if (syncAll) {
      // Sync all users with Stripe customer IDs
      const users = await prisma.userProfile.findMany({
        where: {
          stripe_customer_id: { not: null }
        },
        select: {
          clerk_user_id: true,
          email: true,
          subscription_status: true
        }
      });

      console.log(`Starting sync for ${users.length} users...`);
      
      const results = [];
      for (const user of users) {
        try {
          const synced = await syncUserWithStripe(user.clerk_user_id);
          results.push({
            clerkUserId: user.clerk_user_id,
            email: user.email,
            synced,
            status: 'success'
          });
        } catch (error) {
          results.push({
            clerkUserId: user.clerk_user_id,
            email: user.email,
            synced: false,
            status: 'error',
            error: error instanceof Error ? error.message : 'Unknown error'
          });
        }
      }

      return NextResponse.json({
        message: `Sync completed for ${users.length} users`,
        results
      });

    } else if (clerkUserId) {
      // Sync specific user
      const synced = await syncUserWithStripe(clerkUserId);
      
      return NextResponse.json({
        message: synced ? 'User synced successfully' : 'User was already in sync',
        clerkUserId,
        synced
      });

    } else {
      return NextResponse.json(
        { error: 'Either clerkUserId or syncAll=true must be provided' },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('User sync error:', error);
    return NextResponse.json(
      { error: 'Failed to sync users' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// GET endpoint to check user status
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.ADMIN_SECRET_KEY}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const clerkUserId = searchParams.get('clerkUserId');

  if (!clerkUserId) {
    return NextResponse.json(
      { error: 'clerkUserId query parameter is required' },
      { status: 400 }
    );
  }

  const prisma = new PrismaClient();

  try {
    const userProfile = await prisma.userProfile.findUnique({
      where: { clerk_user_id: clerkUserId },
      include: {
        subscriptions: {
          orderBy: { created_at: 'desc' },
          take: 1
        }
      }
    });

    if (!userProfile) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      user: {
        clerkUserId: userProfile.clerk_user_id,
        email: userProfile.email,
        subscriptionStatus: userProfile.subscription_status,
        stripeCustomerId: userProfile.stripe_customer_id,
        subscriptions: userProfile.subscriptions
      }
    });

  } catch (error) {
    console.error('Error fetching user status:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user status' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
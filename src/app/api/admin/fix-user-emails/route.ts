// app/api/admin/fix-user-emails/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { updateUserEmailFromClerk } from '@/lib/stripe-utils';

export async function POST(request: NextRequest) {
  try {
    // Check admin authorization
    const adminSecret = request.headers.get('x-admin-secret');
    if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET_KEY) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { clerkUserId, fixAll } = body;

    if (fixAll) {
      // Fix all users with temp emails
      const { default: prisma } = await import("@/lib/prisma");
      
      const usersWithTempEmails = await prisma.userProfile.findMany({
        where: {
          email: {
            contains: '@temp.local'
          }
        },
        select: {
          clerk_user_id: true,
          email: true
        }
      });

      console.log(`Found ${usersWithTempEmails.length} users with temp emails`);

      const results = [];
      for (const user of usersWithTempEmails) {
        try {
          const updated = await updateUserEmailFromClerk(user.clerk_user_id);
          results.push({
            clerkUserId: user.clerk_user_id,
            oldEmail: user.email,
            updated
          });
        } catch (error) {
          console.error(`Error fixing user ${user.clerk_user_id}:`, error);
          results.push({
            clerkUserId: user.clerk_user_id,
            oldEmail: user.email,
            updated: false,
            error: error instanceof Error ? error.message : 'Unknown error'
          });
        }
      }

      return NextResponse.json({
        message: `Processed ${usersWithTempEmails.length} users`,
        results
      });

    } else if (clerkUserId) {
      // Fix specific user
      const updated = await updateUserEmailFromClerk(clerkUserId);
      
      return NextResponse.json({
        message: updated ? 'User email updated successfully' : 'No update needed',
        clerkUserId,
        updated
      });

    } else {
      return NextResponse.json(
        { error: 'Either clerkUserId or fixAll=true must be provided' },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('Fix user emails error:', error);
    
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET endpoint to check users with temp emails
export async function GET(request: NextRequest) {
  try {
    // Check admin authorization
    const adminSecret = request.headers.get('x-admin-secret');
    if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET_KEY) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 401 }
      );
    }

    const { default: prisma } = await import("@/lib/prisma");
    
    const usersWithTempEmails = await prisma.userProfile.findMany({
      where: {
        email: {
          contains: '@temp.local'
        }
      },
      select: {
        id: true,
        clerk_user_id: true,
        email: true,
        subscription_status: true,
        stripe_customer_id: true,
        created_at: true
      },
      orderBy: {
        created_at: 'desc'
      }
    });

    return NextResponse.json({
      count: usersWithTempEmails.length,
      users: usersWithTempEmails
    });

  } catch (error) {
    console.error('Get temp email users error:', error);
    
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

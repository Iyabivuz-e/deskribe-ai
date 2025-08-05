// app/api/check-users/route.ts - Check users in database
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Only allow in development environment
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'Endpoint not available in production' },
      { status: 404 }
    );
  }

  try {
    // Import prisma
    const { default: prisma } = await import("@/lib/prisma");

    // Get all users from database
    const users = await prisma.userProfile.findMany({
      select: {
        id: true,
        clerk_user_id: true,
        email: true,
        subscription_status: true,
        free_generations_used: true,
        created_at: true,
        _count: {
          select: {
            generations: true,
            subscriptions: true,
          }
        }
      },
      orderBy: {
        created_at: 'desc'
      }
    });

    const subscriptions = await prisma.subscription.findMany({
      select: {
        id: true,
        user_id: true,
        stripe_subscription_id: true,
        status: true,
        current_period_end: true,
        created_at: true,
      },
      orderBy: {
        created_at: 'desc'
      }
    });

    const generations = await prisma.generation.findMany({
      select: {
        id: true,
        user_id: true,
        input_text: true,
        created_at: true,
      },
      orderBy: {
        created_at: 'desc'
      },
      take: 10 // Only show last 10 generations
    });

    return NextResponse.json({
      success: true,
      stats: {
        totalUsers: users.length,
        totalSubscriptions: subscriptions.length,
        totalGenerations: generations.length,
      },
      users: users,
      subscriptions: subscriptions,
      recentGenerations: generations,
    });

  } catch (error: any) {
    console.error('Database check error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to check database',
        details: error.message,
      },
      { status: 500 }
    );
  }
}

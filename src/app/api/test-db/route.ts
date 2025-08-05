// app/api/test-db/route.ts - Database connection test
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

    // Test database connection
    const userCount = await prisma.userProfile.count();
    const generationCount = await prisma.generation.count();
    const subscriptionCount = await prisma.subscription.count();

    // Test creating a simple record (we'll delete it immediately)
    const testUser = await prisma.userProfile.create({
      data: {
        clerk_user_id: 'test_user_' + Date.now(),
        email: 'test@example.com',
        subscription_status: 'free',
      }
    });

    // Delete the test user
    await prisma.userProfile.delete({
      where: { id: testUser.id }
    });

    return NextResponse.json({
      success: true,
      message: 'Database connection successful',
      stats: {
        users: userCount,
        generations: generationCount,
        subscriptions: subscriptionCount,
      },
      testResult: 'Create and delete operations successful'
    });

  } catch (error: any) {
    console.error('Database test error:', error);
    return NextResponse.json(
      { 
        error: 'Database connection failed',
        details: error.message,
        stack: error.stack
      },
      { status: 500 }
    );
  }
}

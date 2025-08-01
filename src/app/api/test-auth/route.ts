// app/api/test-auth/route.ts - Test authentication
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Use dynamic import to avoid server-only module issues
    const { getAuth } = await import('@clerk/nextjs/server');
    const { userId } = getAuth(request);

    if (!userId) {
      return NextResponse.json(
        { 
          authenticated: false,
          error: 'No userId found in request',
          headers: Object.fromEntries(request.headers.entries())
        },
        { status: 401 }
      );
    }

    return NextResponse.json({
      authenticated: true,
      userId: userId,
      message: 'Authentication successful'
    });

  } catch (error: any) {
    console.error('Auth test error:', error);
    return NextResponse.json(
      { 
        error: 'Authentication test failed',
        details: error.message 
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Use dynamic import to avoid server-only module issues
    const { getAuth } = await import('@clerk/nextjs/server');
    const { userId } = getAuth(request);

    if (!userId) {
      return NextResponse.json(
        { 
          authenticated: false,
          error: 'No userId found in request',
          headers: Object.fromEntries(request.headers.entries())
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    return NextResponse.json({
      authenticated: true,
      userId: userId,
      body: body,
      message: 'POST authentication successful'
    });

  } catch (error: any) {
    console.error('Auth test error:', error);
    return NextResponse.json(
      { 
        error: 'Authentication test failed',
        details: error.message 
      },
      { status: 500 }
    );
  }
}

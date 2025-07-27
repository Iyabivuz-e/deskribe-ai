import { NextResponse } from 'next/server';
import { currentUser } from "@clerk/nextjs/server";

// Dynamic import to avoid build-time database connection issues
async function getPrismaClient() {
  try {
    const { default: prisma } = await import('@/lib/prisma');
    return prisma;
  } catch (error) {
    console.error('Failed to import Prisma client:', error);
    throw new Error('Database connection failed');
  }
}

export async function GET() {
  try {
    // Check authentication first
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get Prisma client dynamically
    const prisma = await getPrismaClient();
    
    // Filter by user ID to ensure users only see their own history
    const history = await prisma.generation.findMany({
      where: {
        user_id: user?.id // Assuming you have a user_id field
      },
      orderBy: {
        created_at: 'desc'
      }
    });

    return NextResponse.json(history);
  } catch (error) {
    console.error('API error at /api/history:', error);
    
    // Return more specific error messages in development
    if (process.env.NODE_ENV === 'development') {
      return NextResponse.json({ 
        error: 'Internal Server Error', 
        details: error instanceof Error ? error.message : 'Unknown error'
      }, { status: 500 });
    }
    
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const url = new URL(request.url);
    const id = url.pathname.split('/').pop();

    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 });
    }

    const prisma = await getPrismaClient();
    
    // Ensure user can only delete their own records
    await prisma.generation.deleteMany({
      where: {
        id: id,
        user_id: user?.id
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const url = new URL(request.url);
    const id = url.pathname.split('/').pop();
    const { output_text } = await request.json();

    if (!id || !output_text) {
      return NextResponse.json({ error: 'ID and output_text required' }, { status: 400 });
    }

    const prisma = await getPrismaClient();
    
    // Ensure user can only update their own records
    const updated = await prisma.generation.updateMany({
      where: {
        id: id,
        user_id: user?.id
      },
      data: {
        output_text: output_text
      }
    });

    if (updated.count === 0) {
      return NextResponse.json({ error: 'Record not found or unauthorized' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update error:', error);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}
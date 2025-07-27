import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { currentUser } from "@clerk/nextjs/server";


export async function GET() {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const history = await prisma.generation.findMany();
    return NextResponse.json(history);
  } catch (error) {
    console.error('API error at /api/history:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

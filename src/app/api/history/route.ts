import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { currentUser } from "@clerk/nextjs/server";


export async function GET() {

    const user = await currentUser()
    if (!user) return NextResponse.json({ "Error": "unauthorized" }, { status: 401 })
    const history = await prisma.generation.findMany();


    return NextResponse.json(history);
}
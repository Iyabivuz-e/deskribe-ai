import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";
import { currentUser } from "@clerk/nextjs/server";


export async function GET(){
    const prisma = await new PrismaClient()

    const user = await currentUser()

    try {
        if(!user) return NextResponse.json({"Error": "unauthorized"}, {status: 401})

        
    } catch (error) {
        
    }
}

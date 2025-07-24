import { NextRequest, NextResponse } from "next/server";
import { generateInvoiceWithOllama } from "@/lib/ai";
import getCurrentUserProfile from "@/lib/auth";
import { PrismaClient } from "@/generated/prisma";


export async function POST(request: NextRequest) {

    const prisma = await new PrismaClient()

    try {

        const userProfile = await getCurrentUserProfile()

        if (!userProfile) {
            return NextResponse.json({ error: "unauthorized" }, { status: 401 })
        }

        const { input, industry } = await request.json()
        if (!input) {
            return NextResponse.json({ "Error": `The input is required to generate invoice` }, { status: 500 })
        }
        // check if user has exhausted his free trials
        if (userProfile.subscription_status === "free") {
            if (userProfile.free_generations_used >= 3) {
                return NextResponse.json({ error: "Free limit reached", needsUpgrade: true }, { status: 403 })
            }
        }
        await prisma.userProfile.update({
            where: { id: userProfile.id },
            data: {
                free_generations_used: {
                    increment: 1
                }
            }
        });
    
        // We then create the generated description to the database.
        const description = await generateInvoiceWithOllama(input, industry)

    //we then save the input to the database.
    await prisma.generation.create({
        data: {
            user_id: userProfile.id,
            input_text: input,
            output_text: description,
            industry
        }
    })

    // Update usage for free users
    if (userProfile.subscription_status === "free") {
        await prisma.userProfile.update({
            where: { id: userProfile.id },
            data: { free_generations_used: userProfile.free_generations_used + 1 }
        })
    }

    return NextResponse.json({
        description,
        remaining: userProfile.subscription_status === 'free'
            ? 4 - (userProfile.free_generations_used + 1)
            : -1 // unlimited
    });

} catch (error) {
    return NextResponse.json({ "Error": `Internal server error: ${error}` }, { status: 500 })
}
}
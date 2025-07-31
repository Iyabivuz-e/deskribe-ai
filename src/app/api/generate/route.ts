import { NextRequest, NextResponse } from "next/server";
import { generateInvoiceWithOllama } from "@/lib/ai";
import { PrismaClient } from "@/generated/prisma";
import { canUserGenerate, SUBSCRIPTION_LIMITS } from "@/lib/constants";

export async function POST(request: NextRequest) {
    const prisma = new PrismaClient();

    try {
        // Use getAuth from request instead of auth() to avoid server-only issues
        const { getAuth } = await import("@clerk/nextjs/server");
        const { userId } = getAuth(request);

        if (!userId) {
            return NextResponse.json({ error: "unauthorized" }, { status: 401 });
        }

        // Try to find existing user profile
        let userProfile = await prisma.userProfile.findUnique({
            where: { clerk_user_id: userId }
        });

        // If user doesn't exist in database, create them automatically
        if (!userProfile) {
            console.log(`Creating new user profile for Clerk user: ${userId}`);

            // Get user details from Clerk
            const { currentUser } = await import("@clerk/nextjs/server");
            const clerkUser = await currentUser();

            if (!clerkUser) {
                console.error('Could not fetch user details from Clerk');
                return NextResponse.json({ error: "Could not fetch user details" }, { status: 500 });
            }

            // Create user profile in database
            userProfile = await prisma.userProfile.create({
                data: {
                    clerk_user_id: userId,
                    email: clerkUser.emailAddresses[0]?.emailAddress || '',
                    subscription_status: 'free',
                    free_generations_used: 0,
                }
            });

            console.log(`✅ Created user profile for ${clerkUser.emailAddresses[0]?.emailAddress}`);
        }

        const { input, industry } = await request.json();
        if (!input) {
            return NextResponse.json({
                error: "The input is required to generate invoice"
            }, { status: 400 });
        }

        const isPremium = userProfile.subscription_status === "premium";

        // Check limits for free users ONLY
        if (!canUserGenerate(userProfile.free_generations_used, isPremium)) {
            return NextResponse.json({
                error: "Free limit reached",
                needsUpgrade: true
            }, { status: 403 });
        }

        // Generate the description
        const description = await generateInvoiceWithOllama(input, industry);

        // Use transaction to ensure data consistency
        const result = await prisma.$transaction(async (tx) => {
            // Save generation to database
            const generation = await tx.generation.create({
                data: {
                    user_id: userProfile.id,
                    input_text: input,
                    output_text: description,
                    industry: industry || 'General'
                }
            });

            // Update usage counter ONLY for free users, and only ONCE
            let updatedUsage = userProfile.free_generations_used;
            if (!isPremium) {
                const updatedProfile = await tx.userProfile.update({
                    where: { id: userProfile.id },
                    data: {
                        free_generations_used: {
                            increment: 1
                        }
                    },
                    select: {
                        free_generations_used: true
                    }
                });
                updatedUsage = updatedProfile.free_generations_used;
            }

            return {
                generation,
                updatedUsage
            };
        });

        // Calculate remaining generations using utility functions
        const remaining = isPremium ? -1 : Math.max(0, SUBSCRIPTION_LIMITS.FREE_MONTHLY_LIMIT - result.updatedUsage);

        return NextResponse.json({
            description,
            remaining,
            isPremium,
            usedGenerations: result.updatedUsage
        });

    } catch (error) {
        console.error('Generation error:', error);
        return NextResponse.json({
            error: "Internal server error"
        }, { status: 500 });
    } finally {
        await prisma.$disconnect();
    }
}
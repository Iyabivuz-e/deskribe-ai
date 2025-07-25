import { NextRequest, NextResponse } from "next/server";
import { generateInvoiceWithOllama } from "@/lib/ai";
import getCurrentUserProfile from "@/lib/auth";
import { PrismaClient } from "@/generated/prisma";
import { SUBSCRIPTION_LIMITS } from "@/lib/constants";

export async function POST(request: NextRequest) {
    const prisma = new PrismaClient();

    try {
        const userProfile = await getCurrentUserProfile();

        if (!userProfile) {
            return NextResponse.json({ error: "unauthorized" }, { status: 401 });
        }

        const { input, industry } = await request.json();
        if (!input) {
            return NextResponse.json({ 
                error: "The input is required to generate invoice" 
            }, { status: 400 });
        }

        const isPremium = userProfile.subscription_status === "premium";
        
        // Check limits for free users ONLY
        if (!isPremium) {
            if (userProfile.free_generations_used >= 3) {
                return NextResponse.json({ 
                    error: "Free limit reached", 
                    needsUpgrade: true 
                }, { status: 403 });
            }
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
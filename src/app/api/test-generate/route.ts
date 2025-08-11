import { NextRequest, NextResponse } from "next/server";
import { generateInvoiceWithOllama } from "@/lib/ai";

export async function POST(request: NextRequest) {
    try {
        const { input, industry } = await request.json();
        
        console.log('🧪 Testing generation with:', { input, industry });
        
        const result = await generateInvoiceWithOllama(input || 'test input', industry);
        
        return NextResponse.json({
            success: true,
            input: input || 'test input',
            industry: industry || 'general',
            result,
            timestamp: new Date().toISOString()
        });
        
    } catch (error) {
        console.error('Test generation error:', error);
        return NextResponse.json({
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}

export async function GET() {
    return NextResponse.json({
        message: "Test generation endpoint. Use POST with { input, industry } to test."
    });
}

import { NextRequest, NextResponse } from "next/server";
import { OpenAI } from "openai";

// Lazy client initialization
let client: OpenAI | null = null;
function getClient() {
    if (!client && process.env.HUGGINGFACE_API_KEY) {
        client = new OpenAI({
            baseURL: "https://router.huggingface.co/v1",
            apiKey: process.env.HUGGINGFACE_API_KEY,
        });
    }
    return client;
}

const TEST_MODELS = [
    "openai/gpt-oss-120b",
    "meta-llama/Llama-3.1-8B-Instruct",
    "microsoft/DialoGPT-medium",
    "Qwen/Qwen2.5-7B-Instruct",
    "microsoft/DialoGPT-large",
    "facebook/blenderbot-400M-distill",
    "google/flan-t5-base",
    "HuggingFaceH4/zephyr-7b-beta"
];

async function testModel(modelName: string): Promise<{ model: string; available: boolean; error?: string; response?: string }> {
    try {
        console.log(`Testing model: ${modelName}`);

        const openaiClient = getClient();
        if (!openaiClient) {
            return {
                model: modelName,
                available: false,
                error: 'OpenAI client not available - missing API key'
            };
        }

        const response = await openaiClient.chat.completions.create({
            model: modelName,
            messages: [
                {
                    role: "user",
                    content: "Hello, please respond with 'Model working'"
                }
            ],
            max_tokens: 10,
            temperature: 0.1,
        });

        const content = response.choices[0]?.message?.content?.trim() || '';
        
        return {
            model: modelName,
            available: true,
            response: content
        };
    } catch (error) {
        console.log(`Model ${modelName} failed:`, error instanceof Error ? error.message : 'Unknown error');
        return {
            model: modelName,
            available: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        };
    }
}

export async function GET(request: NextRequest) {
    try {
        console.log('=== TESTING AVAILABLE MODELS ===');
        console.log('API Key exists:', !!process.env.HUGGINGFACE_API_KEY);
        console.log('API Key length:', process.env.HUGGINGFACE_API_KEY?.length || 0);

        const openaiClient = getClient();
        console.log('Base URL:', openaiClient?.baseURL || 'N/A');

        const results = [];
        
        for (const modelName of TEST_MODELS) {
            const result = await testModel(modelName);
            results.push(result);
            
            // Add a small delay to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 500));
        }

        const availableModels = results.filter(r => r.available);
        const unavailableModels = results.filter(r => !r.available);

        return NextResponse.json({
            success: true,
            summary: {
                total: results.length,
                available: availableModels.length,
                unavailable: unavailableModels.length
            },
            availableModels: availableModels.map(m => ({ model: m.model, response: m.response })),
            unavailableModels: unavailableModels.map(m => ({ model: m.model, error: m.error })),
            allResults: results
        });

    } catch (error) {
        console.error('Model testing error:', error);
        return NextResponse.json({
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}

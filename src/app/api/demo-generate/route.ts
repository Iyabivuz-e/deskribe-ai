// app/api/demo-generate/route.ts - Demo generation endpoint
import { NextRequest, NextResponse } from "next/server";
import { generateInvoiceWithOllama } from "@/lib/ai";
import { rateLimit, rateLimiters } from "@/lib/rate-limit";
import { validateInput, schemas, sanitize } from "@/lib/validation";

// Demo-specific rate limiting (more restrictive)
const demoRateLimit = {
  limiter: {
    limit: async (identifier: string) => {
      // Allow only 3 demo requests per IP per hour
      const key = `demo:${identifier}`;
      const count = parseInt(await getFromCache(key) || '0');
      
      if (count >= 3) {
        return {
          success: false,
          limit: 3,
          remaining: 0,
          reset: Date.now() + (60 * 60 * 1000) // 1 hour
        };
      }
      
      await setInCache(key, (count + 1).toString(), 3600); // 1 hour TTL
      
      return {
        success: true,
        limit: 3,
        remaining: 2 - count,
        reset: Date.now() + (60 * 60 * 1000)
      };
    }
  }
};

// Simple in-memory cache for demo rate limiting
const demoCache = new Map<string, { value: string; expiry: number }>();

async function getFromCache(key: string): Promise<string | null> {
  const item = demoCache.get(key);
  if (!item) return null;
  
  if (Date.now() > item.expiry) {
    demoCache.delete(key);
    return null;
  }
  
  return item.value;
}

async function setInCache(key: string, value: string, ttlSeconds: number): Promise<void> {
  const expiry = Date.now() + (ttlSeconds * 1000);
  demoCache.set(key, { value, expiry });
}

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : 
             request.headers.get('x-real-ip') || 
             'unknown';
  return ip;
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const clientIP = getClientIP(request);
    
    // Apply demo-specific rate limiting
    const rateLimitResult = await demoRateLimit.limiter.limit(clientIP);
    
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { 
          error: "Demo limit exceeded. Please try again later or sign up for unlimited access.",
          limit: rateLimitResult.limit,
          remaining: rateLimitResult.remaining,
          reset: rateLimitResult.reset
        }, 
        { 
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': new Date(rateLimitResult.reset).toISOString(),
          }
        }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    
    // Use a simplified validation schema for demo
    const demoSchema = schemas.generateInput.pick({ input: true });
    const validation = validateInput(demoSchema, {
      input: body.input,
    });

    if (!validation.success || !validation.data) {
      return NextResponse.json({
        error: "Invalid input data",
        details: validation.errors
      }, { status: 400 });
    }

    // Sanitize input to prevent XSS and injection attacks
    const sanitizedInput = await sanitize.text(validation.data.input);

    // Add demo-specific limitations
    if (sanitizedInput.length > 300) {
      return NextResponse.json({
        error: "Demo input limited to 300 characters. Sign up for longer inputs!",
        limit: 300,
        current: sanitizedInput.length
      }, { status: 400 });
    }

    if (process.env.NODE_ENV === 'development') {
      console.log(`🎯 Demo generation request from IP: ${clientIP}`);
    }

    // Generate the description with demo context
    const demoPrompt = `${sanitizedInput}\n\n[DEMO MODE: Generate a professional but concise invoice description]`;

    let description: string;
    try {
      const aiResult = await generateInvoiceWithOllama(demoPrompt);
      description = aiResult.result;
    } catch (error) {
      // Fallback for when AI is not available
      console.log('AI generation failed, using demo fallback:', error);
      const capitalizedInput = sanitizedInput.charAt(0).toUpperCase() + sanitizedInput.slice(1);
      description = `Professional ${capitalizedInput} Services: Comprehensive implementation including planning, execution, and delivery of high-quality results tailored to client specifications and industry standards`;
    }

    // Add demo watermark to output
    const demoOutput = `${description}\n\n---\n✨ Generated with Deskribe AI Demo\n💡 Sign up for unlimited generations and premium features!`;

    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ Demo generation completed for IP: ${clientIP}`);
    }

    return NextResponse.json({
      success: true,
      output: demoOutput,
      demo: true,
      remaining: rateLimitResult.remaining,
      message: "Demo generation successful! Sign up to save results and get unlimited access."
    });

  } catch (error: any) {
    console.error('Demo generation error:', error);
    
    // Don't expose internal errors in demo mode
    return NextResponse.json(
      { 
        error: "Demo generation failed. Please try again or sign up for a more reliable experience.",
        demo: true
      },
      { status: 500 }
    );
  }
}

// Health check endpoint for demo
export async function GET() {
  return NextResponse.json({
    status: "Demo API is running",
    limits: {
      perIP: "3 requests per hour",
      inputLength: "300 characters max",
      features: "Basic generation only"
    },
    upgrade: {
      benefits: [
        "Unlimited generations",
        "Longer input support",
        "Export to multiple formats",
        "Save generation history",
        "Priority support"
      ],
      cta: "Sign up for free at /sign-up"
    }
  });
}

// lib/rate-limit.ts - Production-ready rate limiting
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// Initialize Redis client
const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

// Fallback in-memory store for development
const memoryStore = new Map();

// Rate limiters for different endpoints
export const rateLimiters = {
  // AI Generation - 10 requests per minute for free users, 100 for premium
  generate: new Ratelimit({
    redis: redis || {
      // Fallback in-memory implementation for development
      async get(key: string) {
        const item = memoryStore.get(key);
        if (!item) return null;
        if (Date.now() > item.expiry) {
          memoryStore.delete(key);
          return null;
        }
        return item.value;
      },
      async set(key: string, value: any, options?: { ex?: number }) {
        const expiry = options?.ex ? Date.now() + (options.ex * 1000) : Date.now() + 60000;
        memoryStore.set(key, { value, expiry });
        return 'OK';
      },
      async incr(key: string) {
        const current = await this.get(key) || 0;
        const newValue = parseInt(current.toString()) + 1;
        await this.set(key, newValue, { ex: 60 });
        return newValue;
      }
    } as any,
    limiter: Ratelimit.slidingWindow(10, '1 m'),
    analytics: true,
    prefix: 'ratelimit:generate',
  }),

  // Payment endpoints - 5 requests per minute
  payment: new Ratelimit({
    redis: redis || {
      async get(key: string) {
        const item = memoryStore.get(key);
        if (!item) return null;
        if (Date.now() > item.expiry) {
          memoryStore.delete(key);
          return null;
        }
        return item.value;
      },
      async set(key: string, value: any, options?: { ex?: number }) {
        const expiry = options?.ex ? Date.now() + (options.ex * 1000) : Date.now() + 60000;
        memoryStore.set(key, { value, expiry });
        return 'OK';
      },
      async incr(key: string) {
        const current = await this.get(key) || 0;
        const newValue = parseInt(current.toString()) + 1;
        await this.set(key, newValue, { ex: 60 });
        return newValue;
      }
    } as any,
    limiter: Ratelimit.slidingWindow(5, '1 m'),
    analytics: true,
    prefix: 'ratelimit:payment',
  }),

  // Authentication endpoints - 10 requests per minute
  auth: new Ratelimit({
    redis: redis || {
      async get(key: string) {
        const item = memoryStore.get(key);
        if (!item) return null;
        if (Date.now() > item.expiry) {
          memoryStore.delete(key);
          return null;
        }
        return item.value;
      },
      async set(key: string, value: any, options?: { ex?: number }) {
        const expiry = options?.ex ? Date.now() + (options.ex * 1000) : Date.now() + 60000;
        memoryStore.set(key, { value, expiry });
        return 'OK';
      },
      async incr(key: string) {
        const current = await this.get(key) || 0;
        const newValue = parseInt(current.toString()) + 1;
        await this.set(key, newValue, { ex: 60 });
        return newValue;
      }
    } as any,
    limiter: Ratelimit.slidingWindow(10, '1 m'),
    analytics: true,
    prefix: 'ratelimit:auth',
  }),

  // General API - 30 requests per minute
  api: new Ratelimit({
    redis: redis || {
      async get(key: string) {
        const item = memoryStore.get(key);
        if (!item) return null;
        if (Date.now() > item.expiry) {
          memoryStore.delete(key);
          return null;
        }
        return item.value;
      },
      async set(key: string, value: any, options?: { ex?: number }) {
        const expiry = options?.ex ? Date.now() + (options.ex * 1000) : Date.now() + 60000;
        memoryStore.set(key, { value, expiry });
        return 'OK';
      },
      async incr(key: string) {
        const current = await this.get(key) || 0;
        const newValue = parseInt(current.toString()) + 1;
        await this.set(key, newValue, { ex: 60 });
        return newValue;
      }
    } as any,
    limiter: Ratelimit.slidingWindow(30, '1 m'),
    analytics: true,
    prefix: 'ratelimit:api',
  }),
};

// Helper function to get client identifier
export function getClientIdentifier(request: Request): string {
  // Try to get user ID from headers (set by auth middleware)
  const userId = request.headers.get('x-user-id');
  if (userId) return `user:${userId}`;

  // Fallback to IP address
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown';
  return `ip:${ip}`;
}

// Rate limit middleware
export async function rateLimit(
  request: Request,
  limiter: Ratelimit,
  identifier?: string
): Promise<{ success: boolean; limit: number; remaining: number; reset: Date }> {
  const clientId = identifier || getClientIdentifier(request);
  
  try {
    const result = await limiter.limit(clientId);
    return {
      success: result.success,
      limit: result.limit,
      remaining: result.remaining,
      reset: new Date(result.reset),
    };
  } catch (error) {
    console.error('Rate limiting error:', error);
    // Fail open - allow request if rate limiting fails
    return {
      success: true,
      limit: 0,
      remaining: 0,
      reset: new Date(),
    };
  }
}

// Premium user rate limit adjustments
export function getPremiumRateLimit(isFreeTier: boolean) {
  if (isFreeTier) {
    return rateLimiters.generate; // 10 requests per minute
  }
  
  // Premium users get higher limits
  return new Ratelimit({
    redis: redis || memoryStore as any,
    limiter: Ratelimit.slidingWindow(100, '1 m'), // 100 requests per minute
    analytics: true,
    prefix: 'ratelimit:generate:premium',
  });
}

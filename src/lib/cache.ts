// lib/cache.ts - Production-ready caching system
import { Redis } from '@upstash/redis';

// Initialize Redis client for caching
const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

// Fallback in-memory cache for development
const memoryCache = new Map<string, { value: any; expiry: number }>();

// Cache interface
interface CacheOptions {
  ttl?: number; // Time to live in seconds
  tags?: string[]; // Cache tags for invalidation
}

// Cache implementation
export class Cache {
  private prefix: string;

  constructor(prefix: string = 'cache') {
    this.prefix = prefix;
  }

  private getKey(key: string): string {
    return `${this.prefix}:${key}`;
  }

  async get<T>(key: string): Promise<T | null> {
    const cacheKey = this.getKey(key);

    try {
      if (redis) {
        const value = await redis.get(cacheKey);
        return value as T;
      } else {
        // Fallback to memory cache
        const item = memoryCache.get(cacheKey);
        if (!item) return null;
        
        if (Date.now() > item.expiry) {
          memoryCache.delete(cacheKey);
          return null;
        }
        
        return item.value as T;
      }
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  async set<T>(key: string, value: T, options: CacheOptions = {}): Promise<void> {
    const cacheKey = this.getKey(key);
    const { ttl = 3600 } = options; // Default 1 hour

    try {
      if (redis) {
        await redis.set(cacheKey, value, { ex: ttl });
      } else {
        // Fallback to memory cache
        const expiry = Date.now() + (ttl * 1000);
        memoryCache.set(cacheKey, { value, expiry });
      }
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  async delete(key: string): Promise<void> {
    const cacheKey = this.getKey(key);

    try {
      if (redis) {
        await redis.del(cacheKey);
      } else {
        memoryCache.delete(cacheKey);
      }
    } catch (error) {
      console.error('Cache delete error:', error);
    }
  }

  async invalidatePattern(pattern: string): Promise<void> {
    try {
      if (redis) {
        const keys = await redis.keys(`${this.prefix}:${pattern}`);
        if (keys.length > 0) {
          await redis.del(...keys);
        }
      } else {
        // Fallback to memory cache
        const keysToDelete = Array.from(memoryCache.keys())
          .filter(key => key.startsWith(`${this.prefix}:`) && key.includes(pattern));
        keysToDelete.forEach(key => memoryCache.delete(key));
      }
    } catch (error) {
      console.error('Cache invalidation error:', error);
    }
  }

  async flush(): Promise<void> {
    try {
      if (redis) {
        const keys = await redis.keys(`${this.prefix}:*`);
        if (keys.length > 0) {
          await redis.del(...keys);
        }
      } else {
        memoryCache.clear();
      }
    } catch (error) {
      console.error('Cache flush error:', error);
    }
  }
}

// Pre-configured cache instances
export const userCache = new Cache('user');
export const generationCache = new Cache('generation');
export const subscriptionCache = new Cache('subscription');
export const apiCache = new Cache('api');

// Cache utilities
export const cacheUtils = {
  // User profile caching
  async getUserProfile(userId: string) {
    return userCache.get(`profile:${userId}`);
  },

  async setUserProfile(userId: string, profile: any, ttl = 1800) {
    await userCache.set(`profile:${userId}`, profile, { ttl });
  },

  async invalidateUserProfile(userId: string) {
    await userCache.delete(`profile:${userId}`);
  },

  // Generation history caching
  async getGenerationHistory(userId: string, page = 1) {
    return generationCache.get(`history:${userId}:${page}`);
  },

  async setGenerationHistory(userId: string, page: number, history: any, ttl = 900) {
    await generationCache.set(`history:${userId}:${page}`, history, { ttl });
  },

  async invalidateGenerationHistory(userId: string) {
    await generationCache.invalidatePattern(`history:${userId}:*`);
  },

  // Subscription caching
  async getSubscription(userId: string) {
    return subscriptionCache.get(`subscription:${userId}`);
  },

  async setSubscription(userId: string, subscription: any, ttl = 3600) {
    await subscriptionCache.set(`subscription:${userId}`, subscription, { ttl });
  },

  async invalidateSubscription(userId: string) {
    await subscriptionCache.delete(`subscription:${userId}`);
  },

  // API response caching
  async getApiResponse(endpoint: string, params: string) {
    const key = `${endpoint}:${Buffer.from(params).toString('base64')}`;
    return apiCache.get(key);
  },

  async setApiResponse(endpoint: string, params: string, response: any, ttl = 300) {
    const key = `${endpoint}:${Buffer.from(params).toString('base64')}`;
    await apiCache.set(key, response, { ttl });
  },
};

// Cache middleware for API routes
export function withCache<T>(
  cacheKey: string,
  ttl: number = 300,
  cache: Cache = apiCache
) {
  return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
    const method = descriptor.value;

    descriptor.value = async function (...args: any[]) {
      // Try to get from cache first
      const cached = await cache.get<T>(cacheKey);
      if (cached) {
        return cached;
      }

      // Execute original method
      const result = await method.apply(this, args);

      // Cache the result
      await cache.set(cacheKey, result, { ttl });

      return result;
    };

    return descriptor;
  };
}

// Database query optimization
export const dbOptimizations = {
  // Batch database operations
  async batchUserProfiles(userIds: string[]) {
    const cacheKey = `batch:profiles:${userIds.sort().join(',')}`;
    const cached = await userCache.get(cacheKey);
    
    if (cached) return cached;

    // This would be implemented with actual database batch query
    // const profiles = await prisma.userProfile.findMany({
    //   where: { clerk_user_id: { in: userIds } }
    // });
    
    // await userCache.set(cacheKey, profiles, { ttl: 1800 });
    // return profiles;
  },

  // Optimized pagination
  async getPaginatedGenerations(userId: string, page: number, limit: number) {
    const cacheKey = `generations:${userId}:${page}:${limit}`;
    const cached = await generationCache.get(cacheKey);
    
    if (cached) return cached;

    // This would be implemented with actual database query
    // const generations = await prisma.generation.findMany({
    //   where: { user: { clerk_user_id: userId } },
    //   skip: (page - 1) * limit,
    //   take: limit,
    //   orderBy: { created_at: 'desc' }
    // });
    
    // await generationCache.set(cacheKey, generations, { ttl: 900 });
    // return generations;
  },
};

// Performance monitoring
export const performanceMonitor = {
  async trackCacheHit(key: string) {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Cache hit: ${key}`);
    }
    // In production, send to monitoring service
    // Example: analytics.track('cache_hit', { key });
  },

  async trackCacheMiss(key: string) {
    if (process.env.NODE_ENV === 'development') {
      console.log(`Cache miss: ${key}`);
    }
    // In production, send to monitoring service
    // Example: analytics.track('cache_miss', { key });
  },

  async trackQueryTime(operation: string, startTime: number) {
    const duration = Date.now() - startTime;
    if (duration > 1000) {
      if (process.env.NODE_ENV === 'development') {
        console.warn(`Slow query detected: ${operation} took ${duration}ms`);
      }
      // In production, send to monitoring service
      // Example: analytics.track('slow_query', { operation, duration });
    }
  },
};

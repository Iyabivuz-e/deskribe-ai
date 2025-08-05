// app/api/health/route.ts - Production health check endpoint
import { NextRequest, NextResponse } from 'next/server';
import { getHealthCheckData, validateProductionEnvironment } from '@/lib/production-checks';
import { logger } from '@/lib/logger';

export async function GET(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    // Basic health data
    const healthData = getHealthCheckData();
    
    // Database health check
    let dbStatus = 'unknown';
    let dbLatency = 0;
    
    try {
      const dbStart = Date.now();
      const { default: prisma } = await import('@/lib/prisma');
      await prisma.$queryRaw`SELECT 1`;
      dbLatency = Date.now() - dbStart;
      dbStatus = 'healthy';
    } catch (error) {
      dbStatus = 'unhealthy';
      logger.error('Database health check failed', { error: (error as Error).message });
    }
    
    // External services health
    const services = {
      database: {
        status: dbStatus,
        latency: dbLatency,
      },
      clerk: {
        status: process.env.CLERK_SECRET_KEY ? 'configured' : 'not_configured',
      },
      stripe: {
        status: process.env.STRIPE_SECRET_KEY ? 'configured' : 'not_configured',
      },
      redis: {
        status: (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) 
          ? 'configured' : 'not_configured',
      },
    };
    
    // Overall health status
    const isHealthy = dbStatus === 'healthy' && 
                     services.clerk.status === 'configured' && 
                     services.stripe.status === 'configured';
    
    const responseTime = Date.now() - startTime;
    
    const response = {
      ...healthData,
      status: isHealthy ? 'healthy' : 'degraded',
      services,
      performance: {
        responseTime,
        dbLatency,
      },
      checks: {
        database: dbStatus === 'healthy',
        environment: !!process.env.NODE_ENV,
        authentication: !!process.env.CLERK_SECRET_KEY,
        payments: !!process.env.STRIPE_SECRET_KEY,
      }
    };
    
    // Log health check
    if (process.env.NODE_ENV === 'development') {
      logger.info('Health check completed', {
        status: response.status,
        responseTime,
        dbLatency,
      });
    }
    
    return NextResponse.json(response, {
      status: isHealthy ? 200 : 503,
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
      },
    });
    
  } catch (error) {
    logger.error('Health check failed', { error: (error as Error).message });
    
    return NextResponse.json(
      {
        status: 'unhealthy',
        error: 'Health check failed',
        timestamp: new Date().toISOString(),
        responseTime: Date.now() - startTime,
      },
      { status: 503 }
    );
  }
}

// Detailed health check for monitoring systems
export async function POST(request: NextRequest) {
  // Only allow detailed checks in development or with proper authorization
  const authHeader = request.headers.get('authorization');
  const isAuthorized = authHeader === `Bearer ${process.env.HEALTH_CHECK_TOKEN}` ||
                      process.env.NODE_ENV === 'development';
  
  if (!isAuthorized) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
  
  try {
    const startTime = Date.now();
    
    // Run comprehensive validation
    const validation = await validateProductionEnvironment();
    
    const response = {
      ...getHealthCheckData(),
      validation,
      responseTime: Date.now() - startTime,
      detailed: true,
    };
    
    return NextResponse.json(response, {
      status: validation.critical ? 503 : 200,
    });
    
  } catch (error) {
    logger.error('Detailed health check failed', { error: (error as Error).message });
    
    return NextResponse.json(
      {
        status: 'error',
        error: 'Detailed health check failed',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

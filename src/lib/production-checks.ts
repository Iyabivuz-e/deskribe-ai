// lib/production-checks.ts - Production environment validation
import { logger } from './logger';

interface ProductionCheck {
  name: string;
  check: () => boolean | Promise<boolean>;
  critical: boolean;
  description: string;
}

interface ValidationResult {
  passed: boolean;
  failed: boolean;
  critical: boolean;
  checks: Array<{
    name: string;
    passed: boolean;
    critical: boolean;
    description: string;
  }>;
}

const productionChecks: ProductionCheck[] = [
  {
    name: 'Environment Variables',
    critical: true,
    description: 'All required environment variables are set',
    check: () => {
      const required = [
        'DATABASE_URL',
        'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
        'CLERK_SECRET_KEY',
        'STRIPE_SECRET_KEY',
        'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY',
        'STRIPE_WEBHOOK_SECRET',
        'CLERK_WEBHOOK_SECRET',
      ];
      
      const missing = required.filter(key => !process.env[key]);
      
      if (missing.length > 0) {
        logger.error('Missing required environment variables', { missing });
        return false;
      }
      
      return true;
    }
  },
  {
    name: 'Stripe Keys Validation',
    critical: true,
    description: 'Stripe keys are properly configured for production',
    check: () => {
      const stripeKey = process.env.STRIPE_SECRET_KEY;
      const publicKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
      
      if (!stripeKey || !publicKey) return false;
      
      // Check if using live keys in production
      if (process.env.NODE_ENV === 'production') {
        const isLiveSecret = stripeKey.startsWith('sk_live_');
        const isLivePublic = publicKey.startsWith('pk_live_');
        
        if (!isLiveSecret || !isLivePublic) {
          logger.warn('Using test Stripe keys in production environment');
          return false;
        }
      }
      
      return true;
    }
  },
  {
    name: 'Clerk Configuration',
    critical: true,
    description: 'Clerk authentication is properly configured',
    check: () => {
      const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
      const secretKey = process.env.CLERK_SECRET_KEY;
      
      if (!publishableKey || !secretKey) return false;
      
      // Check if using production keys in production
      if (process.env.NODE_ENV === 'production') {
        const isLivePublishable = publishableKey.startsWith('pk_live_');
        const isLiveSecret = secretKey.startsWith('sk_live_');
        
        if (!isLivePublishable || !isLiveSecret) {
          logger.warn('Using test Clerk keys in production environment');
          return false;
        }
      }
      
      return true;
    }
  },
  {
    name: 'Database Connection',
    critical: true,
    description: 'Database is accessible and properly configured',
    check: async () => {
      try {
        const { default: prisma } = await import('./prisma');
        await prisma.$queryRaw`SELECT 1`;
        return true;
      } catch (error) {
        logger.error('Database connection failed', { error: (error as Error).message });
        return false;
      }
    }
  },
  {
    name: 'HTTPS Configuration',
    critical: true,
    description: 'Application is served over HTTPS in production',
    check: () => {
      if (process.env.NODE_ENV === 'production') {
        const url = process.env.NEXT_PUBLIC_URL || process.env.VERCEL_URL;
        if (url && !url.startsWith('https://')) {
          logger.error('Production URL is not HTTPS', { url });
          return false;
        }
      }
      return true;
    }
  },
  {
    name: 'Console Logs Removed',
    critical: false,
    description: 'Console logs are properly configured for production',
    check: () => {
      // This is handled by next.config.js removeConsole setting
      return process.env.NODE_ENV !== 'production' || 
             process.env.REMOVE_CONSOLE !== 'false';
    }
  },
  {
    name: 'Error Tracking',
    critical: false,
    description: 'Error tracking service is configured',
    check: () => {
      // Check if Sentry or other error tracking is configured
      return !!(process.env.SENTRY_DSN || process.env.LOGGING_WEBHOOK_URL);
    }
  },
  {
    name: 'Rate Limiting',
    critical: false,
    description: 'Rate limiting is properly configured',
    check: () => {
      // Check if Redis is configured for rate limiting
      return !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
    }
  },
  {
    name: 'Email Configuration',
    critical: false,
    description: 'Email service is properly configured',
    check: () => {
      return !!(process.env.RESEND_API_KEY && process.env.FROM_EMAIL);
    }
  }
];

export async function validateProductionEnvironment(): Promise<ValidationResult> {
  const results = [];
  let hasCriticalFailures = false;
  let hasAnyFailures = false;

  logger.info('Starting production environment validation');

  for (const check of productionChecks) {
    try {
      const passed = await check.check();
      
      results.push({
        name: check.name,
        passed,
        critical: check.critical,
        description: check.description,
      });

      if (!passed) {
        hasAnyFailures = true;
        if (check.critical) {
          hasCriticalFailures = true;
          logger.error(`Critical production check failed: ${check.name}`, {
            description: check.description,
          });
        } else {
          logger.warn(`Production check failed: ${check.name}`, {
            description: check.description,
          });
        }
      } else {
        logger.debug(`Production check passed: ${check.name}`);
      }
    } catch (error) {
      hasAnyFailures = true;
      if (check.critical) {
        hasCriticalFailures = true;
      }
      
      logger.error(`Production check error: ${check.name}`, {
        error: (error as Error).message,
        description: check.description,
      });
      
      results.push({
        name: check.name,
        passed: false,
        critical: check.critical,
        description: check.description,
      });
    }
  }

  const result = {
    passed: !hasAnyFailures,
    failed: hasAnyFailures,
    critical: hasCriticalFailures,
    checks: results,
  };

  if (hasCriticalFailures) {
    logger.fatal('Critical production checks failed - application may not function properly');
  } else if (hasAnyFailures) {
    logger.warn('Some production checks failed - application may have reduced functionality');
  } else {
    logger.info('All production checks passed');
  }

  return result;
}

// Run validation on startup in production
export function runStartupValidation() {
  if (process.env.NODE_ENV === 'production') {
    validateProductionEnvironment().then(result => {
      if (result.critical) {
        logger.fatal('Critical production validation failures detected');
        // In a real production environment, you might want to exit the process
        // process.exit(1);
      }
    }).catch(error => {
      logger.fatal('Production validation failed to run', { error: error.message });
    });
  }
}

// Health check endpoint data
export function getHealthCheckData() {
  return {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    version: process.env.npm_package_version || '1.0.0',
    uptime: process.uptime(),
  };
}

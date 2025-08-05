// lib/logger.ts - Production-ready logging system
interface LogContext {
  userId?: string;
  sessionId?: string;
  ip?: string;
  userAgent?: string;
  [key: string]: any;
}

interface LogEntry {
  level: 'debug' | 'info' | 'warn' | 'error' | 'fatal';
  message: string;
  context?: LogContext;
  timestamp: string;
  environment: string;
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === 'development';
  private isProduction = process.env.NODE_ENV === 'production';

  private formatMessage(level: string, message: string, context?: LogContext): LogEntry {
    return {
      level: level as LogEntry['level'],
      message,
      context,
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'unknown',
    };
  }

  private log(level: 'debug' | 'info' | 'warn' | 'error' | 'fatal', message: string, context?: LogContext) {
    const logEntry = this.formatMessage(level, message, context);

    if (this.isDevelopment) {
      // Development: Use console with colors
      const colors = {
        debug: '\x1b[36m', // Cyan
        info: '\x1b[32m',  // Green
        warn: '\x1b[33m',  // Yellow
        error: '\x1b[31m', // Red
        fatal: '\x1b[35m', // Magenta
      };
      const reset = '\x1b[0m';
      
      console.log(
        `${colors[level]}[${level.toUpperCase()}]${reset} ${message}`,
        context ? context : ''
      );
    } else if (this.isProduction) {
      // Production: Structured JSON logging
      console.log(JSON.stringify(logEntry));
      
      // Send to external logging service
      this.sendToExternalService(logEntry);
    }
  }

  private async sendToExternalService(logEntry: LogEntry) {
    // In production, send logs to external service
    // Examples: Sentry, LogRocket, DataDog, etc.
    
    try {
      // Example: Send to webhook or logging service
      if (process.env.LOGGING_WEBHOOK_URL && logEntry.level === 'error') {
        await fetch(process.env.LOGGING_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(logEntry),
        });
      }
    } catch (error) {
      // Fail silently to avoid logging loops
    }
  }

  debug(message: string, context?: LogContext) {
    this.log('debug', message, context);
  }

  info(message: string, context?: LogContext) {
    this.log('info', message, context);
  }

  warn(message: string, context?: LogContext) {
    this.log('warn', message, context);
  }

  error(message: string, context?: LogContext) {
    this.log('error', message, context);
  }

  fatal(message: string, context?: LogContext) {
    this.log('fatal', message, context);
  }

  // Specialized logging methods
  userAction(action: string, userId: string, details?: any) {
    this.info(`User action: ${action}`, {
      userId,
      action,
      details,
    });
  }

  apiRequest(method: string, path: string, userId?: string, duration?: number) {
    this.info(`API ${method} ${path}`, {
      method,
      path,
      userId,
      duration,
      type: 'api_request',
    });
  }

  paymentEvent(event: string, userId: string, amount?: number, currency?: string) {
    this.info(`Payment event: ${event}`, {
      userId,
      event,
      amount,
      currency,
      type: 'payment',
    });
  }

  securityEvent(event: string, ip?: string, userId?: string, details?: any) {
    this.warn(`Security event: ${event}`, {
      event,
      ip,
      userId,
      details,
      type: 'security',
    });
  }

  performanceMetric(metric: string, value: number, context?: LogContext) {
    this.info(`Performance: ${metric} = ${value}`, {
      metric,
      value,
      type: 'performance',
      ...context,
    });
  }
}

// Export singleton instance
export const logger = new Logger();

// Convenience exports for common patterns
export const logUserAction = logger.userAction.bind(logger);
export const logApiRequest = logger.apiRequest.bind(logger);
export const logPaymentEvent = logger.paymentEvent.bind(logger);
export const logSecurityEvent = logger.securityEvent.bind(logger);
export const logPerformanceMetric = logger.performanceMetric.bind(logger);

// Error boundary logging
export function logError(error: Error, context?: LogContext) {
  logger.error(error.message, {
    ...context,
    stack: error.stack,
    name: error.name,
  });
}

// Request logging middleware helper
export function createRequestLogger(req: Request) {
  const startTime = Date.now();
  
  return {
    log: (message: string, context?: any) => {
      logger.info(message, {
        method: req.method,
        url: req.url,
        duration: Date.now() - startTime,
        ...context,
      });
    },
    error: (message: string, context?: any) => {
      logger.error(message, {
        method: req.method,
        url: req.url,
        duration: Date.now() - startTime,
        ...context,
      });
    },
  };
}

export default logger;

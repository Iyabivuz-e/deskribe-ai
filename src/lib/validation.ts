// lib/validation.ts - Production-ready input validation and sanitization
import { z } from 'zod';
import validator from 'validator';

// Initialize DOMPurify for server-side use (lazy loaded)
let purify: any = null;

async function getPurify() {
  if (!purify) {
    if (typeof window !== 'undefined') {
      // Client-side
      const DOMPurify = await import('dompurify');
      purify = DOMPurify.default;
    } else {
      // Server-side
      const { JSDOM } = await import('jsdom');
      const DOMPurify = await import('dompurify');
      const window = new JSDOM('').window;
      purify = DOMPurify.default(window as any);
    }
  }
  return purify;
}

// Common validation schemas
export const schemas = {
  // AI Generation input validation
  generateInput: z.object({
    input: z.string()
      .min(1, 'Input is required')
      .max(5000, 'Input must be less than 5000 characters')
      .refine(
        (val) => !containsMaliciousContent(val),
        'Input contains potentially harmful content'
      ),
    type: z.enum(['invoice', 'receipt', 'estimate', 'quote']).optional(),
    format: z.enum(['json', 'csv', 'pdf']).optional(),
  }),

  // User profile validation
  userProfile: z.object({
    email: z.string()
      .email('Invalid email format')
      .max(255, 'Email must be less than 255 characters')
      .refine(
        (val) => validator.isEmail(val),
        'Invalid email format'
      ),
    firstName: z.string()
      .min(1, 'First name is required')
      .max(50, 'First name must be less than 50 characters')
      .refine(
        (val) => validator.isAlpha(val.replace(/\s/g, '')),
        'First name can only contain letters'
      )
      .optional(),
    lastName: z.string()
      .min(1, 'Last name is required')
      .max(50, 'Last name must be less than 50 characters')
      .refine(
        (val) => validator.isAlpha(val.replace(/\s/g, '')),
        'Last name can only contain letters'
      )
      .optional(),
  }),

  // Payment validation
  paymentInput: z.object({
    priceId: z.string()
      .min(1, 'Price ID is required')
      .regex(/^price_[a-zA-Z0-9]+$/, 'Invalid price ID format'),
    billingCycle: z.enum(['monthly', 'yearly']),
    successUrl: z.string().url('Invalid success URL').optional(),
    cancelUrl: z.string().url('Invalid cancel URL').optional(),
  }),

  // Contact form validation
  contactForm: z.object({
    name: z.string()
      .min(1, 'Name is required')
      .max(100, 'Name must be less than 100 characters')
      .refine(
        (val) => !containsMaliciousContent(val),
        'Name contains invalid characters'
      ),
    email: z.string()
      .email('Invalid email format')
      .max(255, 'Email must be less than 255 characters'),
    subject: z.string()
      .min(1, 'Subject is required')
      .max(200, 'Subject must be less than 200 characters')
      .refine(
        (val) => !containsMaliciousContent(val),
        'Subject contains invalid characters'
      ),
    message: z.string()
      .min(10, 'Message must be at least 10 characters')
      .max(2000, 'Message must be less than 2000 characters')
      .refine(
        (val) => !containsMaliciousContent(val),
        'Message contains potentially harmful content'
      ),
  }),

  // Webhook validation
  webhookPayload: z.object({
    id: z.string().min(1),
    type: z.string().min(1),
    data: z.record(z.any()),
    created: z.number().positive(),
  }),
};

// Sanitization functions
export const sanitize = {
  // HTML sanitization
  html: async (input: string): Promise<string> => {
    const purifyInstance = await getPurify();
    return purifyInstance.sanitize(input, {
      ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br'],
      ALLOWED_ATTR: [],
    });
  },

  // Text sanitization (remove HTML, scripts, etc.)
  text: async (input: string): Promise<string> => {
    const purifyInstance = await getPurify();
    return purifyInstance.sanitize(input, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
  },

  // Email sanitization
  email: (input: string): string => {
    return validator.normalizeEmail(input.toLowerCase().trim()) || '';
  },

  // URL sanitization
  url: (input: string): string => {
    const trimmed = input.trim();
    if (!validator.isURL(trimmed)) {
      throw new Error('Invalid URL format');
    }
    return trimmed;
  },

  // Phone number sanitization
  phone: (input: string): string => {
    return input.replace(/[^\d+\-\(\)\s]/g, '').trim();
  },

  // SQL injection prevention
  sqlString: (input: string): string => {
    return input.replace(/['";\\]/g, '');
  },
};

// Security checks
export function containsMaliciousContent(input: string): boolean {
  const maliciousPatterns = [
    // Script injection
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /javascript:/gi,
    /vbscript:/gi,
    /onload\s*=/gi,
    /onerror\s*=/gi,
    /onclick\s*=/gi,
    
    // SQL injection patterns
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION)\b)/gi,
    /(\b(OR|AND)\s+\d+\s*=\s*\d+)/gi,
    /('|(\\')|(;)|(\\;)|(\-\-)|(\#))/gi,
    
    // XSS patterns
    /(<|&lt;)\s*\/?script/gi,
    /(<|&lt;)\s*\/?iframe/gi,
    /(<|&lt;)\s*\/?object/gi,
    /(<|&lt;)\s*\/?embed/gi,
    /(<|&lt;)\s*\/?form/gi,
    
    // Command injection
    /(\||;|&|`|\$\(|\$\{)/gi,
    
    // Path traversal
    /\.\.\//gi,
    /\.\.\\/gi,
  ];

  return maliciousPatterns.some(pattern => pattern.test(input));
}

// Validation middleware
export function validateInput<T>(schema: z.ZodSchema<T>, data: unknown): {
  success: boolean;
  data?: T;
  errors?: string[];
} {
  try {
    const result = schema.parse(data);
    return { success: true, data: result };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        errors: error.errors.map(err => `${err.path.join('.')}: ${err.message}`)
      };
    }
    return {
      success: false,
      errors: ['Validation failed']
    };
  }
}

// Rate limiting validation
export function validateRateLimit(headers: Headers): boolean {
  const remaining = headers.get('X-RateLimit-Remaining');
  return remaining ? parseInt(remaining) > 0 : true;
}

// File upload validation
export function validateFileUpload(file: File, options: {
  maxSize?: number;
  allowedTypes?: string[];
  allowedExtensions?: string[];
} = {}): { valid: boolean; error?: string } {
  const {
    maxSize = 5 * 1024 * 1024, // 5MB default
    allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
    allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.pdf']
  } = options;

  // Check file size
  if (file.size > maxSize) {
    return { valid: false, error: `File size exceeds ${maxSize / 1024 / 1024}MB limit` };
  }

  // Check file type
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: `File type ${file.type} not allowed` };
  }

  // Check file extension
  const extension = '.' + file.name.split('.').pop()?.toLowerCase();
  if (!allowedExtensions.includes(extension)) {
    return { valid: false, error: `File extension ${extension} not allowed` };
  }

  return { valid: true };
}

// Environment variable validation
export function validateEnvVars(): { valid: boolean; missing: string[] } {
  const required = [
    'DATABASE_URL',
    'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
    'CLERK_SECRET_KEY',
    'STRIPE_SECRET_KEY',
    'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY',
  ];

  const missing = required.filter(key => !process.env[key]);
  
  return {
    valid: missing.length === 0,
    missing
  };
}

// Environment variable validation for production deployment
export function validateEnvironment() {
  const required = [
    'DATABASE_URL',
    'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
    'CLERK_SECRET_KEY',
    'STRIPE_SECRET_KEY',
    'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY',
    'STRIPE_WEBHOOK_SECRET'
  ];

  const optional = [
    'HUGGINGFACE_API_KEY', // AI features will use fallbacks if missing
    'REDIS_URL' // Caching will be disabled if missing
  ];

  const missing = required.filter(key => !process.env[key]);
  const optionalMissing = optional.filter(key => !process.env[key]);

  if (missing.length > 0) {
    console.error('❌ Missing required environment variables:', missing);
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }

  if (optionalMissing.length > 0) {
    console.warn('⚠️ Missing optional environment variables (features will be limited):', optionalMissing);
  }

  console.log('✅ Environment validation passed');
  return true;
}

// Check if AI features are available
export function isAIAvailable(): boolean {
  return !!process.env.HUGGINGFACE_API_KEY;
}

// Check if Redis caching is available
export function isRedisAvailable(): boolean {
  return !!process.env.REDIS_URL;
}

#!/usr/bin/env node

/**
 * Environment Variable Validation Script
 * Run this to validate your environment setup before deployment
 */

const requiredVars = [
  'DATABASE_URL',
  'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
  'CLERK_SECRET_KEY',
  'STRIPE_SECRET_KEY',
  'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY',
  'STRIPE_WEBHOOK_SECRET',
  'NEXT_PUBLIC_STRIPE_PREMIUM_MONTHLY_PRICE_ID',
  'NEXT_PUBLIC_STRIPE_PREMIUM_YEARLY_PRICE_ID',
  'NEXT_PUBLIC_URL',
  'ADMIN_SECRET_KEY'
];

const optionalVars = [
  'HUGGINGFACE_API_KEY',
  'REDIS_URL',
  'RESEND_API_KEY',
  'FROM_EMAIL',
  'SENTRY_DSN',
  'CLERK_WEBHOOK_SECRET'
];

function validateEnvironment() {
  console.log('🔍 Validating Environment Variables...\n');
  
  let hasErrors = false;
  let hasWarnings = false;

  // Check required variables
  console.log('✅ Required Variables:');
  requiredVars.forEach(varName => {
    const value = process.env[varName];
    if (!value) {
      console.log(`❌ ${varName}: MISSING`);
      hasErrors = true;
    } else {
      const maskedValue = varName.includes('SECRET') || varName.includes('KEY') 
        ? `${value.substring(0, 8)}...` 
        : value.length > 50 
        ? `${value.substring(0, 30)}...` 
        : value;
      console.log(`✅ ${varName}: ${maskedValue}`);
    }
  });

  console.log('\n⚠️  Optional Variables (features may be limited if missing):');
  optionalVars.forEach(varName => {
    const value = process.env[varName];
    if (!value) {
      console.log(`⚠️  ${varName}: MISSING (feature will be disabled)`);
      hasWarnings = true;
    } else {
      const maskedValue = varName.includes('SECRET') || varName.includes('KEY') 
        ? `${value.substring(0, 8)}...` 
        : value.length > 50 
        ? `${value.substring(0, 30)}...` 
        : value;
      console.log(`✅ ${varName}: ${maskedValue}`);
    }
  });

  // Validate specific formats
  console.log('\n🔍 Format Validation:');
  
  // Database URL
  const dbUrl = process.env.DATABASE_URL;
  if (dbUrl && !dbUrl.startsWith('postgresql://')) {
    console.log('❌ DATABASE_URL: Must be a PostgreSQL connection string');
    hasErrors = true;
  } else if (dbUrl) {
    console.log('✅ DATABASE_URL: Valid PostgreSQL format');
  }

  // Clerk keys
  const clerkPub = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  if (clerkPub && !clerkPub.startsWith('pk_')) {
    console.log('❌ NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: Must start with pk_');
    hasErrors = true;
  } else if (clerkPub) {
    console.log('✅ NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: Valid format');
  }

  const clerkSecret = process.env.CLERK_SECRET_KEY;
  if (clerkSecret && !clerkSecret.startsWith('sk_')) {
    console.log('❌ CLERK_SECRET_KEY: Must start with sk_');
    hasErrors = true;
  } else if (clerkSecret) {
    console.log('✅ CLERK_SECRET_KEY: Valid format');
  }

  // Stripe keys
  const stripePub = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
  if (stripePub && !stripePub.startsWith('pk_')) {
    console.log('❌ NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: Must start with pk_');
    hasErrors = true;
  } else if (stripePub) {
    console.log('✅ NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: Valid format');
  }

  const stripeSecret = process.env.STRIPE_SECRET_KEY;
  if (stripeSecret && !stripeSecret.startsWith('sk_')) {
    console.log('❌ STRIPE_SECRET_KEY: Must start with sk_');
    hasErrors = true;
  } else if (stripeSecret) {
    console.log('✅ STRIPE_SECRET_KEY: Valid format');
  }

  // Price IDs
  const monthlyPrice = process.env.NEXT_PUBLIC_STRIPE_PREMIUM_MONTHLY_PRICE_ID;
  if (monthlyPrice && !monthlyPrice.startsWith('price_')) {
    console.log('❌ NEXT_PUBLIC_STRIPE_PREMIUM_MONTHLY_PRICE_ID: Must start with price_');
    hasErrors = true;
  } else if (monthlyPrice) {
    console.log('✅ NEXT_PUBLIC_STRIPE_PREMIUM_MONTHLY_PRICE_ID: Valid format');
  }

  // Admin secret length
  const adminSecret = process.env.ADMIN_SECRET_KEY;
  if (adminSecret && adminSecret.length < 32) {
    console.log('❌ ADMIN_SECRET_KEY: Must be at least 32 characters long');
    hasErrors = true;
  } else if (adminSecret) {
    console.log('✅ ADMIN_SECRET_KEY: Sufficient length');
  }

  // Summary
  console.log('\n📊 Summary:');
  if (hasErrors) {
    console.log('❌ Environment validation FAILED - fix required variables before deployment');
    process.exit(1);
  } else if (hasWarnings) {
    console.log('⚠️  Environment validation PASSED with warnings - some features may be limited');
    console.log('🚀 Safe to deploy, but consider adding optional variables for full functionality');
  } else {
    console.log('✅ Environment validation PASSED - all systems ready for deployment!');
  }
}

// Run validation
validateEnvironment();

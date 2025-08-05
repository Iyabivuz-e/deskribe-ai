# 🚀 Production Deployment Guide

## ✅ Pre-Deployment Checklist

### **1. Environment Configuration**
```bash
# Copy environment template
cp .env.example .env.local

# Fill in all required values:
- NEXT_PUBLIC_URL (your production domain)
- DATABASE_URL (production database)
- All Stripe live keys (sk_live_, pk_live_)
- All Clerk production keys
- Webhook secrets
- Email configuration
```

### **2. Database Setup**
```bash
# Run database migrations
npx prisma db push

# Verify database connection
npm run test:db
```

### **3. Security Configuration**
- ✅ Security headers configured in `next.config.js`
- ✅ Rate limiting implemented
- ✅ Input validation and sanitization
- ✅ Error pages created
- ✅ HTTPS enforced

### **4. Performance Optimization**
- ✅ Bundle optimization enabled
- ✅ Image optimization configured
- ✅ Caching system implemented
- ✅ Code splitting enabled

### **5. SEO & Monitoring**
- ✅ Robots.txt configured
- ✅ Sitemap.xml generated
- ✅ Structured data implemented
- ✅ Error tracking ready

## 🔧 Deployment Steps

### **Step 1: Build & Test**
```bash
# Install dependencies
npm install

# Run type checking
npm run type-check

# Build for production
npm run build

# Test the build locally
npm start
```

### **Step 2: Environment Variables**
Set these in your deployment platform:

#### **Required Variables:**
```bash
NEXT_PUBLIC_URL=https://yourdomain.com
DATABASE_URL=postgresql://...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
CLERK_SECRET_KEY=sk_live_...
CLERK_WEBHOOK_SECRET=whsec_...
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
RESEND_API_KEY=re_...
FROM_EMAIL=noreply@yourdomain.com
```

#### **Optional Variables:**
```bash
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...
SENTRY_DSN=https://...
```

### **Step 3: Webhook Configuration**

#### **Stripe Webhooks:**
1. Go to Stripe Dashboard → Webhooks
2. Add endpoint: `https://yourdomain.com/api/webhook/stripe`
3. Select events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`

#### **Clerk Webhooks:**
1. Go to Clerk Dashboard → Webhooks
2. Add endpoint: `https://yourdomain.com/api/webhook/clerk`
3. Select events:
   - `user.created`
   - `user.updated`
   - `user.deleted`

### **Step 4: Domain Configuration**

#### **DNS Records:**
```bash
# A Record
@ → Your server IP

# CNAME Record
www → yourdomain.com

# MX Records (for email)
@ → mail.yourdomain.com
```

#### **SSL Certificate:**
- Enable HTTPS
- Configure SSL certificate
- Set up automatic renewal

## 🌐 Platform-Specific Deployment

### **Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Configure environment variables in Vercel dashboard
```

### **Netlify**
```bash
# Build command
npm run build

# Publish directory
.next

# Environment variables in Netlify dashboard
```

### **Railway**
```bash
# Connect GitHub repository
# Set environment variables
# Deploy automatically on push
```

### **DigitalOcean App Platform**
```bash
# Connect GitHub repository
# Configure build settings
# Set environment variables
```

## 🔍 Post-Deployment Verification

### **1. Functionality Tests**
- [ ] Homepage loads correctly
- [ ] User registration works and redirects to dashboard
- [ ] User login works and redirects to dashboard
- [ ] Demo page works without authentication
- [ ] AI generation works for authenticated users
- [ ] Payment flow works end-to-end
- [ ] Email notifications work
- [ ] Error pages display correctly
- [ ] Health check endpoint responds correctly (`/api/health`)

### **2. Performance Tests**
```bash
# Run Lighthouse audit
npx lighthouse https://yourdomain.com

# Check Core Web Vitals
# Verify loading times < 3s
# Check mobile responsiveness
```

### **3. Security Tests**
- [ ] HTTPS enforced
- [ ] Security headers present
- [ ] Rate limiting working
- [ ] Input validation working
- [ ] No sensitive data exposed

### **4. SEO Verification**
- [ ] Robots.txt accessible
- [ ] Sitemap.xml accessible
- [ ] Meta tags present
- [ ] Structured data valid
- [ ] Open Graph tags working

## 📊 Monitoring Setup

### **1. Error Tracking**
```bash
# Sentry setup (optional)
npm install @sentry/nextjs
```

### **2. Analytics**
```bash
# Google Analytics
# Vercel Analytics
# Custom analytics
```

### **3. Uptime Monitoring**
- Set up uptime monitoring
- Configure alerts
- Monitor API endpoints

## 🚨 Troubleshooting

### **Common Issues:**

#### **Build Failures:**
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

#### **Environment Variable Issues:**
```bash
# Verify all required variables are set
# Check for typos in variable names
# Ensure no trailing spaces
```

#### **Database Connection Issues:**
```bash
# Verify DATABASE_URL format
# Check database permissions
# Test connection manually
```

#### **Webhook Issues:**
```bash
# Verify webhook URLs are correct
# Check webhook secrets
# Test webhook endpoints manually
```

## 📈 Performance Optimization

### **1. Caching Strategy**
- Enable Redis caching
- Configure CDN
- Set up browser caching

### **2. Database Optimization**
- Add database indexes
- Optimize queries
- Set up connection pooling

### **3. Bundle Optimization**
```bash
# Analyze bundle size
ANALYZE=true npm run build

# Check for unused dependencies
npx depcheck
```

## 🔒 Security Best Practices

### **1. Regular Updates**
```bash
# Update dependencies regularly
npm audit
npm update
```

### **2. Security Monitoring**
- Monitor for vulnerabilities
- Set up security alerts
- Regular security audits

### **3. Backup Strategy**
- Database backups
- Code repository backups
- Environment variable backups

## 📞 Support & Maintenance

### **1. Monitoring Checklist**
- [ ] Error rates < 1%
- [ ] Response times < 2s
- [ ] Uptime > 99.9%
- [ ] Database performance
- [ ] Payment success rates

### **2. Regular Maintenance**
- Weekly dependency updates
- Monthly security audits
- Quarterly performance reviews
- Annual architecture reviews

---

**Your application is now production-ready with enterprise-grade security, performance, and monitoring!** 🎉

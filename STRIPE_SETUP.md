# 🔐 Production-Ready Stripe Payment System Setup

## Required Environment Variables

Add these to your `.env.local` file:

```bash
# Stripe Configuration
STRIPE_SECRET_KEY=sk_live_... # Use sk_test_... for testing
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_... # Use pk_test_... for testing
STRIPE_WEBHOOK_SECRET=whsec_... # From Stripe Dashboard

# Email Configuration (for notifications)
RESEND_API_KEY=re_... # Get from resend.com
FROM_EMAIL=noreply@yourdomain.com

# Application URLs
NEXT_PUBLIC_URL=https://yourdomain.com # Your production URL
```

## Stripe Setup Checklist

### 1. Create Stripe Products and Prices

```bash
# Create Premium Monthly Product
curl https://api.stripe.com/v1/products \
  -u sk_test_...: \
  -d name="Premium Monthly" \
  -d description="Deskribe AI Premium Monthly Subscription"

# Create Premium Monthly Price
curl https://api.stripe.com/v1/prices \
  -u sk_test_...: \
  -d product=prod_... \
  -d unit_amount=1500 \
  -d currency=usd \
  -d "recurring[interval]=month"

# Create Premium Annual Product
curl https://api.stripe.com/v1/products \
  -u sk_test_...: \
  -d name="Premium Annual" \
  -d description="Deskribe AI Premium Annual Subscription"

# Create Premium Annual Price
curl https://api.stripe.com/v1/prices \
  -u sk_test_...: \
  -d product=prod_... \
  -d unit_amount=11900 \
  -d currency=usd \
  -d "recurring[interval]=year"
```

### 2. Update Price IDs in Code

Update `src/lib/plans.ts`:

```typescript
export const STRIPE_PRICE_IDS = {
  PREMIUM_MONTHLY: 'price_...', // Your monthly price ID
  PREMIUM_YEARLY: 'price_...', // Your annual price ID
};
```

### 3. Configure Webhooks

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://yourdomain.com/api/webhook/stripe`
3. Select these events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
   - `charge.dispute.created`
   - `customer.subscription.trial_will_end`
   - `invoice.payment_action_required`

4. Copy the webhook secret to `STRIPE_WEBHOOK_SECRET`

### 4. Configure Customer Portal

1. Go to Stripe Dashboard → Settings → Billing → Customer Portal
2. Enable the portal
3. Configure allowed features:
   - ✅ Update payment methods
   - ✅ Download invoices
   - ✅ Cancel subscriptions
   - ✅ Update billing information

### 5. Email Setup (Resend)

1. Sign up at [resend.com](https://resend.com)
2. Verify your domain
3. Get API key and add to `RESEND_API_KEY`
4. Set `FROM_EMAIL` to your verified domain email

## Security Features Implemented

### ✅ Payment Security
- Webhook signature verification
- User session validation
- Customer ID verification
- Payment intent validation
- Secure API endpoints with authentication

### ✅ Data Protection
- No sensitive payment data stored locally
- Stripe handles all PCI compliance
- Encrypted webhook payloads
- Secure customer portal sessions

### ✅ Error Handling
- Comprehensive error logging
- Graceful failure handling
- Automatic webhook retries
- User-friendly error messages

### ✅ Email Notifications
- Payment success confirmations
- Payment failure alerts
- Subscription cancellation notices
- Refund confirmations
- Professional HTML templates

## Testing

### Test Cards (Stripe Test Mode)

```bash
# Successful payment
4242424242424242

# Declined payment
4000000000000002

# Requires authentication (3D Secure)
4000002500003155

# Insufficient funds
4000000000009995
```

### Test Webhooks

Use Stripe CLI to test webhooks locally:

```bash
# Install Stripe CLI
stripe listen --forward-to localhost:3000/api/webhook/stripe

# Trigger test events
stripe trigger checkout.session.completed
stripe trigger invoice.payment_failed
```

## Production Deployment

### 1. Environment Variables
- Switch to live Stripe keys
- Update webhook endpoint URL
- Configure production email settings

### 2. Domain Verification
- Verify your domain with Resend
- Update CORS settings if needed
- Test email delivery

### 3. Monitoring
- Set up Stripe Dashboard alerts
- Monitor webhook delivery
- Track failed payments
- Monitor email delivery rates

## API Endpoints

### Payment Management
- `POST /api/create-checkout` - Create payment session
- `POST /api/manage-subscription` - Subscription management
- `POST /api/verify-payment` - Verify payment status
- `GET /api/billing-history` - Get billing history
- `POST /api/webhook/stripe` - Stripe webhooks

### Subscription Actions
```typescript
// Cancel subscription
fetch('/api/manage-subscription', {
  method: 'POST',
  body: JSON.stringify({ action: 'cancel' })
});

// Reactivate subscription
fetch('/api/manage-subscription', {
  method: 'POST',
  body: JSON.stringify({ action: 'reactivate' })
});

// Request refund
fetch('/api/manage-subscription', {
  method: 'POST',
  body: JSON.stringify({ 
    action: 'request_refund',
    paymentIntentId: 'pi_...',
    reason: 'Customer request'
  })
});
```

## Support & Troubleshooting

### Common Issues

1. **Webhook not receiving events**
   - Check webhook URL is correct
   - Verify webhook secret
   - Check Stripe Dashboard logs

2. **Payment not updating user status**
   - Check webhook processing logs
   - Verify user ID mapping
   - Check database updates

3. **Email not sending**
   - Verify Resend API key
   - Check domain verification
   - Review email logs

### Monitoring

- Stripe Dashboard for payment monitoring
- Application logs for webhook processing
- Email delivery reports from Resend
- Database subscription status tracking

## Security Best Practices

1. **Never expose secret keys** in frontend code
2. **Always verify webhook signatures**
3. **Validate user permissions** for all actions
4. **Use HTTPS** for all webhook endpoints
5. **Log security events** for monitoring
6. **Implement rate limiting** on payment endpoints
7. **Sanitize user inputs** in refund requests

This setup provides enterprise-grade payment processing with comprehensive security, monitoring, and user experience features.

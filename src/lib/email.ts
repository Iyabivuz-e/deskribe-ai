// lib/email.ts - Production-ready email service
import { Resend } from 'resend';

// Initialize Resend with fallback for build time
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export interface EmailTemplate {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export class EmailService {
  private static instance: EmailService;
  private fromEmail = process.env.FROM_EMAIL || 'noreply@deskribe.ai';

  public static getInstance(): EmailService {
    if (!EmailService.instance) {
      EmailService.instance = new EmailService();
    }
    return EmailService.instance;
  }

  async sendEmail(template: EmailTemplate): Promise<boolean> {
    try {
      if (!process.env.RESEND_API_KEY || !resend) {
        console.warn('RESEND_API_KEY not configured, skipping email send');
        return false;
      }

      const result = await resend.emails.send({
        from: this.fromEmail,
        to: template.to,
        subject: template.subject,
        html: template.html,
        text: template.text,
      });

      console.log('Email sent successfully:', result.data?.id);
      return true;
    } catch (error) {
      console.error('Failed to send email:', error);
      return false;
    }
  }

  // Payment Success Email
  async sendPaymentSuccessEmail(
    userEmail: string,
    userName: string,
    amount: number,
    currency: string,
    planName: string,
    nextBillingDate: Date
  ): Promise<boolean> {
    const template: EmailTemplate = {
      to: userEmail,
      subject: '🎉 Payment Successful - Welcome to Deskribe AI Premium!',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Payment Successful</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">🎉 Welcome to Premium!</h1>
          </div>
          
          <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #e9ecef;">
            <h2 style="color: #495057; margin-top: 0;">Hi ${userName},</h2>
            
            <p style="font-size: 16px; margin-bottom: 20px;">
              Thank you for upgrading to Deskribe AI Premium! Your payment has been processed successfully.
            </p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #28a745; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #28a745;">Payment Details</h3>
              <p><strong>Plan:</strong> ${planName}</p>
              <p><strong>Amount:</strong> ${currency.toUpperCase()} $${(amount / 100).toFixed(2)}</p>
              <p><strong>Next Billing:</strong> ${nextBillingDate.toLocaleDateString()}</p>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #667eea;">What's Included:</h3>
              <ul style="padding-left: 20px;">
                <li>✨ Unlimited AI generations</li>
                <li>📊 Advanced industry categories</li>
                <li>📁 Export to multiple formats (PDF, CSV, Excel)</li>
                <li>⚡ Bulk generation (up to 10 items at once)</li>
                <li>📈 Generation history & templates</li>
                <li>🎧 Priority support</li>
              </ul>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_URL}/dashboard" 
                 style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
                Start Using Premium Features
              </a>
            </div>
            
            <p style="font-size: 14px; color: #6c757d; text-align: center; margin-top: 30px;">
              Questions? Reply to this email or contact us at support@deskribe.ai
            </p>
          </div>
        </body>
        </html>
      `,
      text: `Hi ${userName},\n\nThank you for upgrading to Deskribe AI Premium! Your payment of ${currency.toUpperCase()} $${(amount / 100).toFixed(2)} has been processed successfully.\n\nPlan: ${planName}\nNext Billing: ${nextBillingDate.toLocaleDateString()}\n\nYou now have access to unlimited AI generations, advanced features, and priority support.\n\nStart using your premium features: ${process.env.NEXT_PUBLIC_URL}/dashboard\n\nQuestions? Contact us at support@deskribe.ai`
    };

    return this.sendEmail(template);
  }

  // Payment Failed Email
  async sendPaymentFailedEmail(
    userEmail: string,
    userName: string,
    amount: number,
    currency: string,
    planName: string,
    retryDate?: Date
  ): Promise<boolean> {
    const template: EmailTemplate = {
      to: userEmail,
      subject: '⚠️ Payment Failed - Action Required',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Payment Failed</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #dc3545 0%, #c82333 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">⚠️ Payment Failed</h1>
          </div>
          
          <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #e9ecef;">
            <h2 style="color: #495057; margin-top: 0;">Hi ${userName},</h2>
            
            <p style="font-size: 16px; margin-bottom: 20px;">
              We were unable to process your payment for Deskribe AI Premium. Please update your payment method to continue enjoying premium features.
            </p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #dc3545; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #dc3545;">Payment Details</h3>
              <p><strong>Plan:</strong> ${planName}</p>
              <p><strong>Amount:</strong> ${currency.toUpperCase()} $${(amount / 100).toFixed(2)}</p>
              ${retryDate ? `<p><strong>Next Retry:</strong> ${retryDate.toLocaleDateString()}</p>` : ''}
            </div>
            
            <div style="background: #fff3cd; padding: 20px; border-radius: 8px; border-left: 4px solid #ffc107; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #856404;">What happens next?</h3>
              <p>• Your premium features will remain active for a few days</p>
              <p>• We'll automatically retry the payment</p>
              <p>• Update your payment method to avoid service interruption</p>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_URL}/dashboard?tab=billing" 
                 style="background: linear-gradient(135deg, #dc3545 0%, #c82333 100%); color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
                Update Payment Method
              </a>
            </div>
            
            <p style="font-size: 14px; color: #6c757d; text-align: center; margin-top: 30px;">
              Need help? Contact us at support@deskribe.ai
            </p>
          </div>
        </body>
        </html>
      `,
      text: `Hi ${userName},\n\nWe were unable to process your payment for Deskribe AI Premium (${currency.toUpperCase()} $${(amount / 100).toFixed(2)}).\n\nPlease update your payment method to continue enjoying premium features.\n\nUpdate payment method: ${process.env.NEXT_PUBLIC_URL}/dashboard?tab=billing\n\nContact us: support@deskribe.ai`
    };

    return this.sendEmail(template);
  }

  // Subscription Cancelled Email
  async sendSubscriptionCancelledEmail(
    userEmail: string,
    userName: string,
    planName: string,
    endDate: Date
  ): Promise<boolean> {
    const template: EmailTemplate = {
      to: userEmail,
      subject: '😢 Subscription Cancelled - We\'ll Miss You!',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Subscription Cancelled</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #6c757d 0%, #495057 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">😢 Subscription Cancelled</h1>
          </div>
          
          <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #e9ecef;">
            <h2 style="color: #495057; margin-top: 0;">Hi ${userName},</h2>
            
            <p style="font-size: 16px; margin-bottom: 20px;">
              We're sorry to see you go! Your Deskribe AI Premium subscription has been cancelled.
            </p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #6c757d; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #6c757d;">Cancellation Details</h3>
              <p><strong>Plan:</strong> ${planName}</p>
              <p><strong>Access Until:</strong> ${endDate.toLocaleDateString()}</p>
              <p><strong>Status:</strong> You'll continue to have premium access until ${endDate.toLocaleDateString()}</p>
            </div>
            
            <div style="background: #d1ecf1; padding: 20px; border-radius: 8px; border-left: 4px solid #17a2b8; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #0c5460;">What's Next?</h3>
              <p>• Your premium features remain active until ${endDate.toLocaleDateString()}</p>
              <p>• After that, you'll be moved to our free plan</p>
              <p>• You can reactivate anytime - we'd love to have you back!</p>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_URL}/pricing" 
                 style="background: linear-gradient(135deg, #17a2b8 0%, #138496 100%); color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
                Reactivate Subscription
              </a>
            </div>
            
            <p style="font-size: 14px; color: #6c757d; text-align: center; margin-top: 30px;">
              We'd love your feedback: support@deskribe.ai
            </p>
          </div>
        </body>
        </html>
      `,
      text: `Hi ${userName},\n\nYour Deskribe AI Premium subscription has been cancelled.\n\nYou'll continue to have premium access until ${endDate.toLocaleDateString()}, after which you'll be moved to our free plan.\n\nYou can reactivate anytime at: ${process.env.NEXT_PUBLIC_URL}/pricing\n\nWe'd love your feedback: support@deskribe.ai`
    };

    return this.sendEmail(template);
  }

  // Refund Processed Email
  async sendRefundProcessedEmail(
    userEmail: string,
    userName: string,
    amount: number,
    currency: string,
    reason?: string
  ): Promise<boolean> {
    const template: EmailTemplate = {
      to: userEmail,
      subject: '💰 Refund Processed - Deskribe AI',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Refund Processed</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #28a745 0%, #20c997 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">💰 Refund Processed</h1>
          </div>
          
          <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #e9ecef;">
            <h2 style="color: #495057; margin-top: 0;">Hi ${userName},</h2>
            
            <p style="font-size: 16px; margin-bottom: 20px;">
              Your refund has been processed successfully. The amount will appear in your account within 5-10 business days.
            </p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #28a745; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #28a745;">Refund Details</h3>
              <p><strong>Amount:</strong> ${currency.toUpperCase()} $${(amount / 100).toFixed(2)}</p>
              <p><strong>Processing Time:</strong> 5-10 business days</p>
              ${reason ? `<p><strong>Reason:</strong> ${reason}</p>` : ''}
            </div>
            
            <div style="background: #d4edda; padding: 20px; border-radius: 8px; border-left: 4px solid #28a745; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #155724;">What's Next?</h3>
              <p>• The refund will appear on your original payment method</p>
              <p>• You'll receive a confirmation from your bank/card issuer</p>
              <p>• Your account has been adjusted accordingly</p>
            </div>
            
            <p style="font-size: 14px; color: #6c757d; text-align: center; margin-top: 30px;">
              Questions about your refund? Contact us at support@deskribe.ai
            </p>
          </div>
        </body>
        </html>
      `,
      text: `Hi ${userName},\n\nYour refund of ${currency.toUpperCase()} $${(amount / 100).toFixed(2)} has been processed successfully.\n\nThe amount will appear in your account within 5-10 business days.\n\n${reason ? `Reason: ${reason}\n\n` : ''}Questions? Contact us at support@deskribe.ai`
    };

    return this.sendEmail(template);
  }
}

export const emailService = EmailService.getInstance();

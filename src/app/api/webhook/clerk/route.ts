import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { Webhook } from 'svix';
import prisma from '@/lib/prisma';

type ClerkWebhookEvent = {
  type: string;
  data: {
    id: string;
    email_addresses: Array<{
      email_address: string;
      id: string;
    }>;
    first_name?: string;
    last_name?: string;
    username?: string;
    created_at: number;
  };
};

export async function POST(req: NextRequest) {
  // Get the headers
  const headerPayload = headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occurred -- no svix headers', {
      status: 400
    });
  }

  // Get the body
  const payload = await req.text();
  const body = JSON.parse(payload);

  // Create a new Svix instance with your secret.
  const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET || '');

  let evt: ClerkWebhookEvent;

  // Verify the payload with the headers
  try {
    evt = wh.verify(payload, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as ClerkWebhookEvent;
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('Error occurred', {
      status: 400
    });
  }

  // Handle the webhook
  const eventType = evt.type;
  if (process.env.NODE_ENV === 'development') {
    console.log(`Clerk webhook received: ${eventType}`);
  }

  if (eventType === 'user.created') {
    try {
      const { id: clerkUserId, email_addresses } = evt.data;
      const primaryEmail = email_addresses[0]?.email_address;

      if (!primaryEmail) {
        console.error('No email address found for user:', clerkUserId);
        return NextResponse.json({ error: 'No email address found' }, { status: 400 });
      }

      // Check if user already exists
      const existingUser = await prisma.userProfile.findUnique({
        where: { clerk_user_id: clerkUserId }
      });

      if (existingUser) {
        console.log(`User ${clerkUserId} already exists in database`);
        return NextResponse.json({ message: 'User already exists' });
      }

      // Create user profile
      const userProfile = await prisma.userProfile.create({
        data: {
          clerk_user_id: clerkUserId,
          email: primaryEmail,
          subscription_status: 'free',
          free_generations_used: 0,
        }
      });

      console.log(`✅ Created user profile for ${primaryEmail} (${clerkUserId})`);
      
      return NextResponse.json({ 
        message: 'User profile created successfully',
        userId: userProfile.id 
      });

    } catch (error) {
      console.error('Error creating user profile:', error);
      return NextResponse.json(
        { error: 'Failed to create user profile' },
        { status: 500 }
      );
    }
  }

  if (eventType === 'user.updated') {
    try {
      const { id: clerkUserId, email_addresses } = evt.data;
      const primaryEmail = email_addresses[0]?.email_address;

      if (!primaryEmail) {
        console.error('No email address found for user:', clerkUserId);
        return NextResponse.json({ error: 'No email address found' }, { status: 400 });
      }

      // Update user profile if it exists
      const updatedUser = await prisma.userProfile.updateMany({
        where: { clerk_user_id: clerkUserId },
        data: {
          email: primaryEmail,
        }
      });

      if (updatedUser.count === 0) {
        console.log(`User ${clerkUserId} not found in database, creating new profile`);
        
        // Create user profile if it doesn't exist
        const userProfile = await prisma.userProfile.create({
          data: {
            clerk_user_id: clerkUserId,
            email: primaryEmail,
            subscription_status: 'free',
            free_generations_used: 0,
          }
        });

        console.log(`✅ Created user profile for ${primaryEmail} (${clerkUserId})`);
      } else {
        console.log(`✅ Updated user profile for ${primaryEmail} (${clerkUserId})`);
      }

      return NextResponse.json({ message: 'User profile updated successfully' });

    } catch (error) {
      console.error('Error updating user profile:', error);
      return NextResponse.json(
        { error: 'Failed to update user profile' },
        { status: 500 }
      );
    }
  }

  if (eventType === 'user.deleted') {
    try {
      const { id: clerkUserId } = evt.data;

      // Find user profile first to get Stripe customer ID
      const userProfile = await prisma.userProfile.findUnique({
        where: { clerk_user_id: clerkUserId },
        include: { subscriptions: true }
      });

      if (!userProfile) {
        console.log(`No user profile found for Clerk user: ${clerkUserId}`);
        return NextResponse.json({ message: 'User profile not found' });
      }

      // Cancel any active Stripe subscriptions
      if (userProfile.stripe_customer_id) {
        try {
          const { stripe } = await import('@/lib/stripe');

          // Get active subscriptions
          const subscriptions = await stripe.subscriptions.list({
            customer: userProfile.stripe_customer_id,
            status: 'active',
          });

          // Cancel all active subscriptions
          for (const subscription of subscriptions.data) {
            await stripe.subscriptions.cancel(subscription.id);
            console.log(`Cancelled Stripe subscription: ${subscription.id}`);
          }
        } catch (stripeError) {
          console.error('Error cancelling Stripe subscriptions:', stripeError);
          // Continue with database cleanup even if Stripe fails
        }
      }

      // Delete user profile and related data
      await prisma.$transaction(async (tx) => {
        // Delete generations first (if any foreign key constraints)
        await tx.generation.deleteMany({
          where: {
            user: { clerk_user_id: clerkUserId }
          }
        });

        // Delete subscriptions
        await tx.subscription.deleteMany({
          where: {
            user: { clerk_user_id: clerkUserId }
          }
        });

        // Delete user profile
        await tx.userProfile.deleteMany({
          where: { clerk_user_id: clerkUserId }
        });
      });

      console.log(`✅ Deleted user profile and cancelled subscriptions for ${clerkUserId}`);

      return NextResponse.json({ message: 'User profile deleted successfully' });

    } catch (error) {
      console.error('Error deleting user profile:', error);
      return NextResponse.json(
        { error: 'Failed to delete user profile' },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ message: 'Webhook received' });
}

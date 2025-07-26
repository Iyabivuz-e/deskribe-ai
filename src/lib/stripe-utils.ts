// // lib/stripe-utils.ts
// import { StriprSubscriptionStatus } from '@/types/stripe';
// import { stripe } from './stripe';
// import { PrismaClient } from '@/generated/prisma';

// export async function createStripeCustomer(
//   email: string,
//   clerkUserId: string,
//   name?: string
// ) {
//   try {
//     const customer = await stripe.customers.create({
//       email,
//       name,
//       metadata: {
//         clerk_user_id: clerkUserId,
//       },
//     });
//     return customer;
//   } catch (error) {
//     console.error('Error creating Stripe customer:', error);
//     throw error;
//   }
// }

// export async function getOrCreateStripeCustomer(
//   userProfile: any
// ): Promise<string> {
//   const prisma = new PrismaClient();
  
//   try {
//     if (userProfile.stripe_customer_id) {
//       // ✅ Verify customer exists in Stripe
//       try {
//         await stripe.customers.retrieve(userProfile.stripe_customer_id);
//         return userProfile.stripe_customer_id;
//       } catch (error: any) {
//         if (error.type === 'StripeInvalidRequestError' && error.code === 'resource_missing') {
//           console.warn(`Stripe customer ${userProfile.stripe_customer_id} not found, creating new one`);
//           // ✅ Clear the invalid customer ID from database
//           await prisma.userProfile.update({
//             where: { id: userProfile.id },
//             data: { stripe_customer_id: null }
//           });
//         } else {
//           throw error; // Re-throw other errors
//         }
//       }
//     }

//     // ✅ Create new customer (either no existing ID or invalid ID was cleared)
//     const customer = await createStripeCustomer(
//       userProfile.email,
//       userProfile.clerk_user_id,
//       userProfile.full_name
//     );

//     // ✅ Update database with new customer ID
//     await prisma.userProfile.update({
//       where: { id: userProfile.id },
//       data: { stripe_customer_id: customer.id }
//     });

//     return customer.id;

//   } finally {
//     await prisma.$disconnect();
//   }
// }

// export async function getSubscriptionStatus(
//   customerId: string
// ): Promise<StriprSubscriptionStatus> {
//   try {
//     const subscriptions = await stripe.subscriptions.list({
//       customer: customerId,
//       status: 'active',
//       limit: 1,
//     });

//     if (subscriptions.data.length === 0) {
//       return { isActive: false };
//     }

//     const subscription = subscriptions.data[0];
//     return {
//       isActive: subscription.status === 'active',
//       currentPeriodEnd: new Date(subscription.current_period_end * 1000),
//       cancelAtPeriodEnd: subscription.cancel_at_period_end,
//       status: subscription.status,
//     };
//   } catch (error) {
//     console.error('Error getting subscription status:', error);
//     return { isActive: false };
//   }
// }



// lib/stripe-utils.ts
import { StriprSubscriptionStatus } from '@/types/stripe';
import { stripe } from './stripe';
import { PrismaClient } from '@/generated/prisma';

export async function createStripeCustomer(
  email: string,
  clerkUserId: string,
  name?: string
) {
  try {
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: {
        clerk_user_id: clerkUserId,
      },
    });
    return customer;
  } catch (error) {
    console.error('Error creating Stripe customer:', error);
    throw error;
  }
}

export async function getOrCreateStripeCustomer(
  userProfile: any
): Promise<string> {
  const prisma = new PrismaClient();
  
  try {
    if (userProfile.stripe_customer_id) {
      // Verify customer exists in Stripe
      try {
        await stripe.customers.retrieve(userProfile.stripe_customer_id);
        return userProfile.stripe_customer_id;
      } catch (error: any) {
        if (error.type === 'StripeInvalidRequestError' && error.code === 'resource_missing') {
          console.warn(`Stripe customer ${userProfile.stripe_customer_id} not found, creating new one`);
          // Clear the invalid customer ID from database
          await prisma.userProfile.update({
            where: { id: userProfile.id },
            data: { stripe_customer_id: null }
          });
        } else {
          throw error;
        }
      }
    }

    // Create new customer (either no existing ID or invalid ID was cleared)
    const customer = await createStripeCustomer(
      userProfile.email,
      userProfile.clerk_user_id,
      userProfile.full_name
    );

    // Update database with new customer ID
    await prisma.userProfile.update({
      where: { id: userProfile.id },
      data: { stripe_customer_id: customer.id }
    });

    return customer.id;

  } finally {
    await prisma.$disconnect();
  }
}

export async function getSubscriptionStatus(
  customerId: string
): Promise<StriprSubscriptionStatus> {
  try {
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: 'active',
      limit: 1,
    });

    if (subscriptions.data.length === 0) {
      return { isActive: false };
    }

    const subscription = subscriptions.data[0];
    return {
      isActive: subscription.status === 'active',
      currentPeriodEnd: new Date(subscription.current_period_end * 1000),
      cancelAtPeriodEnd: subscription.cancel_at_period_end,
      status: subscription.status,
    };
  } catch (error) {
    console.error('Error getting subscription status:', error);
    return { isActive: false };
  }
}

// New utility function to check user's current subscription status
export async function getUserSubscriptionStatus(
  clerkUserId: string
): Promise<{
  status: 'free' | 'premium';
  subscription?: any;
  isActive: boolean;
}> {
  const prisma = new PrismaClient();
  
  try {
    const userProfile = await prisma.userProfile.findUnique({
      where: { clerk_user_id: clerkUserId },
      include: {
        subscriptions: {
          orderBy: { created_at: 'desc' },
          take: 1
        }
      }
    });

    if (!userProfile) {
      return { status: 'free', isActive: false };
    }

    // Check database status first
    const dbStatus = userProfile.subscription_status as 'free' | 'premium';
    
    // If user has stripe_customer_id, verify with Stripe
    if (userProfile.stripe_customer_id && dbStatus === 'premium') {
      const stripeStatus = await getSubscriptionStatus(userProfile.stripe_customer_id);
      
      // If Stripe says inactive but DB says premium, fix the DB
      if (!stripeStatus.isActive) {
        await prisma.userProfile.update({
          where: { id: userProfile.id },
          data: { subscription_status: 'free' }
        });
        return { status: 'free', isActive: false };
      }
      
      return {
        status: 'premium',
        subscription: userProfile.subscriptions[0],
        isActive: stripeStatus.isActive
      };
    }

    return {
      status: dbStatus,
      subscription: userProfile.subscriptions[0],
      isActive: dbStatus === 'premium'
    };

  } catch (error) {
    console.error('Error getting user subscription status:', error);
    return { status: 'free', isActive: false };
  } finally {
    await prisma.$disconnect();
  }
}

// Utility function to sync user status with Stripe (for manual fixes)
export async function syncUserWithStripe(clerkUserId: string): Promise<boolean> {
  const prisma = new PrismaClient();
  
  try {
    const userProfile = await prisma.userProfile.findUnique({
      where: { clerk_user_id: clerkUserId }
    });

    if (!userProfile || !userProfile.stripe_customer_id) {
      return false;
    }

    const stripeStatus = await getSubscriptionStatus(userProfile.stripe_customer_id);
    const correctStatus = stripeStatus.isActive ? 'premium' : 'free';

    if (userProfile.subscription_status !== correctStatus) {
      await prisma.userProfile.update({
        where: { id: userProfile.id },
        data: { subscription_status: correctStatus }
      });
      
      console.log(`✅ Synced user ${clerkUserId} status from ${userProfile.subscription_status} to ${correctStatus}`);
      return true;
    }

    return false;
  } catch (error) {
    console.error('Error syncing user with Stripe:', error);
    return false;
  } finally {
    await prisma.$disconnect();
  }
}
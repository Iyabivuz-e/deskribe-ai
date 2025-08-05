// @/lib/auth.ts
export async function getCurrentUserProfile() {
  try {
    // Dynamic imports to avoid server-only module issues
    const [
      { auth },
      { currentUser },
      { default: prisma }
    ] = await Promise.all([
      import("@clerk/nextjs/server"),
      import("@clerk/nextjs/server"),
      import("@/lib/prisma")
    ]);

    const { userId } = await auth();

    if (!userId) {
      return null;
    }

    // Try to find existing user profile
    let user = await prisma.userProfile.findUnique({
      where: { clerk_user_id: userId }
    });

    // If user doesn't exist in database, create them automatically
    if (!user) {
      if (process.env.NODE_ENV === 'development') {
        console.log(`Creating new user profile for Clerk user: ${userId}`);
      }

      // Get user details from Clerk
      const clerkUser = await currentUser();

      if (!clerkUser) {
        console.error('Could not fetch user details from Clerk');
        return null;
      }

      // Create user profile in database
      user = await prisma.userProfile.create({
        data: {
          clerk_user_id: userId,
          email: clerkUser.emailAddresses[0]?.emailAddress || '',
          subscription_status: 'free',
          free_generations_used: 0,
        }
      });

      if (process.env.NODE_ENV === 'development') {
        console.log(`✅ Created user profile for ${clerkUser.emailAddresses[0]?.emailAddress}`);
      }
    }

    return user;
  } catch (error) {
    console.error('Error in getCurrentUserProfile:', error);
    return null;
  }
}

export async function requireAuth() {
  try {
    // Dynamic import to avoid server-only module issues
    const { auth } = await import("@clerk/nextjs/server");

    const { userId } = await auth();

    if (!userId) {
      throw new Error('Authentication required');
    }

    return userId;
  } catch (error) {
    console.error('Error in requireAuth:', error);
    throw new Error('Authentication failed');
  }
}
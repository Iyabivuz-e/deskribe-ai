import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

// Dynamic imports to avoid build-time issues
async function getDependencies() {
  try {
    const [
      { default: getCurrentUserProfile },
      { clerkClient },
      { default: prisma }
    ] = await Promise.all([
      import("@/lib/auth"),
      import("@clerk/nextjs/server"),
      import("@/lib/prisma")
    ]);
    
    return { getCurrentUserProfile, clerkClient, prisma };
  } catch (error) {
    console.error('Failed to import dependencies:', error);
    throw new Error('Service initialization failed');
  }
}

export async function GET() {
  try {
    // Check authentication first (this is safe during build)
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized - No user found" },
        { status: 401 }
      );
    }

    // Import dependencies dynamically
    const { getCurrentUserProfile } = await getDependencies();
    
    const user = await getCurrentUserProfile();
    
    // Check if user exists
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized - No user found" },
        { status: 401 }
      );
    }

    // ✅ Return ALL necessary user information for the app
    const fullUserProfile = {
      id: user.id,
      email: user.email,
      clerkId: user.clerk_user_id, 
      subscription_status: user.subscription_status || 'free',
      free_generations_used: user.free_generations_used || 0,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };

    return NextResponse.json(
      { 
        success: true,
        user: fullUserProfile 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Error fetching user profile:", error);
    
    // More specific error handling
    if (error instanceof Error) {
      if (error.message.includes('auth') || error.message.includes('Unauthorized')) {
        return NextResponse.json(
          { 
            success: false,
            error: "Authentication failed" 
          },
          { status: 401 }
        );
      }
      
      if (error.message.includes('Service initialization failed')) {
        return NextResponse.json(
          { 
            success: false,
            error: "Service temporarily unavailable" 
          },
          { status: 503 }
        );
      }
    }

    return NextResponse.json(
      { 
        success: false,
        error: "Internal server error" 
      },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  let clerkDeletionSucceeded = false;

  try {
    // Step 1: Get current authenticated user (from Clerk)
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized - No valid user session" },
        { status: 401 }
      );
    }

    // Import dependencies dynamically
    const { clerkClient, prisma } = await getDependencies();

    // Step 2: Confirm user exists in Clerk
    let clerkUser;
    try {
      const client = await clerkClient();
      clerkUser = await client.users.getUser(userId);
    } catch (err) {
      console.error(`Clerk user not found for ID: ${userId}`);
      return NextResponse.json(
        { error: "User not found in Clerk." },
        { status: 404 }
      );
    }

    // Step 3: Try to delete from Clerk
    try {
      const client = await clerkClient();
      await client.users.deleteUser(userId);
      clerkDeletionSucceeded = true;
      console.log(`Successfully deleted Clerk user: ${userId}`);
    } catch (err) {
      console.error("Failed to delete user from Clerk:", err);
      return NextResponse.json(
        { error: "Failed to delete user from Clerk." },
        { status: 500 }
      );
    }

    // Step 4: Check for matching user in Prisma DB
    const dbUser = await prisma.userProfile.findUnique({
      where: { clerk_user_id: userId },
    });

    if (dbUser) {
      try {
        // Delete all related records first (if any foreign key constraints)
        await prisma.$transaction(async (tx) => {
          // Delete related records first (adjust based on your schema)
          await tx.generation.deleteMany({
            where: { user_id: dbUser?.id }
          });
          
          // Then delete the user profile
          await tx.userProfile.delete({
            where: { id: dbUser?.id },
          });
        });
        
        console.log(`Deleted user from database with ID: ${dbUser?.id}`);
      } catch (err) {
        console.error("Clerk user deleted, but DB deletion failed:", err);
        return NextResponse.json(
          {
            message: "User deleted from Clerk, but failed to delete from DB.",
            deletedFromClerk: true,
            deletedFromDatabase: false,
          },
          { status: 207 }
        );
      }
    } else {
      console.warn("No matching DB user found. Clerk deletion completed.");
    }

    return NextResponse.json(
      {
        message: "User account deleted successfully.",
        deletedFromClerk: true,
        deletedFromDatabase: !!dbUser,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Unexpected error during account deletion:", error);
    return NextResponse.json(
      {
        error: "An unexpected error occurred while deleting the user.",
        deletedFromClerk: clerkDeletionSucceeded,
      },
      { status: 500 }
    );
  }
}

// export async function PATCH(request: Request) {
//   try {
//     // Check authentication first
//     const { userId } = await auth();
//     if (!userId) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     // Import dependencies dynamically
//     const { getCurrentUserProfile, clerkClient } = await getDependencies();
    
//     const user = await getCurrentUserProfile();

//     if (!user) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const body = await request.json();

//     // Validate and sanitize the update data
//     const allowedFields = ['firstName', 'lastName', 'username'];
//     const updateData: Record<string, any> = {};

//     for (const field of allowedFields) {
//       if (body[field] !== undefined) {
//         updateData[field] = body[field];
//       }
//     }

//     if (Object.keys(updateData).length === 0) {
//       return NextResponse.json(
//         { error: "No valid fields to update" },
//         { status: 400 }
//       );
//     }

//     // Update in Clerk
//     const client = await clerkClient();
//     const updatedUser = await client.users.updateUser(userId, updateData);

//     return NextResponse.json(
//       {
//         message: "User updated successfully",
//         user: {
//           id: updatedUser.id,
//           firstName: updatedUser.firstName,
//           lastName: updatedUser.lastName,
//           username: updatedUser.username,
//         }
//       },
//       { status: 200 }
//     );

//   } catch (error) {
//     console.error("Error updating user:", error);

//     if (error instanceof Error && error.message.includes('auth')) {
//       return NextResponse.json(
//         { error: "Authentication failed" },
//         { status: 401 }
//       );
//     }

//     return NextResponse.json(
//       { error: "Failed to update user" },
//       { status: 500 }
//     );
//   }
// }
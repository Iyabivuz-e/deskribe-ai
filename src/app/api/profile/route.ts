import { NextResponse, NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Use getAuth from request instead of auth() to avoid server-only issues
    const { getAuth } = await import("@clerk/nextjs/server");
    const { userId } = getAuth(request);

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized - No valid user session" },
        { status: 401 }
      );
    }

    // Import prisma
    const { default: prisma } = await import("@/lib/prisma");

    // Try to find existing user profile
    let user = await prisma.userProfile.findUnique({
      where: { clerk_user_id: userId }
    });

    // If user doesn't exist in database, create them automatically
    if (!user) {
      console.log(`Creating new user profile for Clerk user: ${userId}`);

      // Create user profile with basic information
      // We'll update the email later when we have access to it
      try {
        user = await prisma.userProfile.create({
          data: {
            clerk_user_id: userId,
            email: `user_${userId.slice(-8)}@temp.local`, // Temporary email, will be updated
            subscription_status: 'free',
            free_generations_used: 0,
          },
        });

        console.log(`✅ Created user profile for ${userId}`);
      } catch (error: any) {
        console.error('Error creating user profile:', error);

        // Check if it's a unique constraint error (user might have been created by another request)
        if (error.code === 'P2002') {
          // Try to fetch the user again
          user = await prisma.userProfile.findUnique({
            where: { clerk_user_id: userId }
          });

          if (user) {
            console.log(`User profile found after unique constraint error`);
          } else {
            return NextResponse.json(
              { error: "Failed to create user profile" },
              { status: 500 }
            );
          }
        } else {
          return NextResponse.json(
            { error: "Failed to create user profile" },
            { status: 500 }
          );
        }
      }
    }

    console.log(user)
    
    // Check if user exists in database
    if (!user) {
      return NextResponse.json(
        { error: "User profile not found" },
        { status: 404 }
      );
    }

    // ✅ Return ALL necessary user information for the app
    const fullUserProfile = {
      id: user?.id,
      email: user?.email,
      clerkId: user?.clerk_user_id, 
      subscription_status: user?.subscription_status || 'free',
      free_generations_used: user?.free_generations_used || 0,
      created_at: user?.created_at,
      updated_at: user?.updated_at,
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

export async function DELETE(request: NextRequest) {
  try {
    // Use getAuth from request instead of auth() to avoid server-only issues
    const { getAuth } = await import("@clerk/nextjs/server");
    const { userId } = getAuth(request);

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized - No valid user session" },
        { status: 401 }
      );
    }

    // Import prisma
    const { default: prismaClient } = await import("@/lib/prisma");

    // Find user profile
    const user = await prismaClient.userProfile.findUnique({
      where: { clerk_user_id: userId }
    });

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized - No valid user session" },
        { status: 401 }
      );
    }

    // Import Clerk client and Prisma
    const { clerkClient } = await import("@clerk/nextjs/server");
    const { default: prisma } = await import("@/lib/prisma");

    // Step 1: Try to delete from Clerk using the clerk_user_id from your DB
    try {
      const client = await clerkClient();
      await client.users.deleteUser(user.clerk_user_id);
      console.log(`Successfully deleted Clerk user: ${user.clerk_user_id}`);
    } catch (err) {
      console.error("Failed to delete user from Clerk:", err);
      return NextResponse.json(
        { error: "Failed to delete user from Clerk." },
        { status: 500 }
      );
    }

    // Step 2: Delete from database
    try {
      await prisma.$transaction(async (tx: any) => {
        // Delete related records first (if any foreign key constraints)
        if (tx.generation) {
          await tx.generation.deleteMany({
            where: { userId: user.id }
          });
        }
        
        // Then delete the user profile
        await tx.userProfile.delete({
          where: { id: user.id },
        });
      });
      
      console.log(`Deleted user from database with ID: ${user.id}`);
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

    return NextResponse.json(
      {
        message: "User account deleted successfully.",
        deletedFromClerk: true,
        deletedFromDatabase: true,
      },
      { status: 200 }
    );
    
  } catch (error) {
    console.error("Unexpected error during account deletion:", error);
    return NextResponse.json(
      {
        error: "An unexpected error occurred while deleting the user.",
      },
      { status: 500 }
    );
  }
}

// export async function PATCH(request: Request) {
//   try {
//     // ✅ Use your global function to get the current user
//     const user = await getCurrentUserProfile();

//     if (!user) {
//       return NextResponse.json(
//         { error: "User profile not found" },
//         { status: 404 }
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

// //     // Dynamic import for clerkClient
// //     const { clerkClient } = await import("@clerk/nextjs/server");
// //     const client = await clerkClient();
// //     const updatedUser = await client.users.updateUser(user.clerk_user_id, updateData);

// //     return NextResponse.json(
// //       {
// //         message: "User updated successfully",
// //         user: {
// //           id: updatedUser.id,
// //           firstName: updatedUser.firstName,
// //           lastName: updatedUser.lastName,
// //           username: updatedUser.username,
// //         }
// //       },
// //       { status: 200 }
// //     );

// //   } catch (error) {
// //     console.error("Error updating user:", error);

// //     if (error instanceof Error && error.message.includes('auth')) {
// //       return NextResponse.json(
// //         { error: "Authentication failed" },
// //         { status: 401 }
// //       );
// //     }

// //     return NextResponse.json(
// //       { error: "Failed to update user" },
// //       { status: 500 }
// //     );
// //   }
// // }
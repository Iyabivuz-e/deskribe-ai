import { NextResponse } from "next/server";
import getCurrentUserProfile from "@/lib/auth";
import { clerkClient, auth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";

//ONLY FOR ADMIN

// export async function GET() {
//   try {
//     const user = await getCurrentUserProfile();
    
//     // Check if user exists
//     if (!user) {
//       return NextResponse.json(
//         { error: "Unauthorized - No user found" },
//         { status: 401 }
//       );
//     }

//     // ✅ Return ALL necessary user information for the app
//     const fullUserProfile = {
//       id: user.id,
//       email: user.email,
//       clerkId: user.clerk_user_id, 
//       subscription_status: user.subscription_status || 'free',
//       free_generations_used: user.free_generations_used || 0,
//       created_at: user.created_at,
//       updated_at: user.updated_at,
     
//     };

//     return NextResponse.json(
//       { 
//         success: true,
//         user: fullUserProfile 
//       },
//       { status: 200 }
//     );

//   } catch (error) {
//     console.error("Error fetching user profile:", error);
    
//     // Check if it's an authentication error
//     if (error instanceof Error && error.message.includes('auth')) {
//       return NextResponse.json(
//         { 
//           success: false,
//           error: "Authentication failed" 
//         },
//         { status: 401 }
//       );
//     }

//     return NextResponse.json(
//       { 
//         success: false,
//         error: "Internal server error" 
//       },
//       { status: 500 }
//     );
//   }
// }
// ***********************************


export async function DELETE() {
    let clerkDeletionSucceeded = false;

    try {
        // Step 1: Get current authenticated user (from Clerk)
        const user = await (await auth()).userId

        if (!user) {
            return NextResponse.json(
                { error: "Unauthorized - No valid user session" },
                { status: 401 }
            );
        }

        // Step 2: Confirm user exists in Clerk
        let clerkUser;
        try {
            const client = await clerkClient()
          clerkUser = await client.users.getUser(user);
        } catch (err) {
          console.error(`Clerk user not found for ID: ${user}`);
          return NextResponse.json(
            { error: "User not found in Clerk." },
            { status: 404 }
          );
        }

        // Step 3: Try to delete from Clerk
        try {
            const client = await clerkClient()
            client.users.deleteUser(user)
            clerkDeletionSucceeded = true;
            console.log(`Successfully deleted Clerk user: ${user}`);
        } catch (err) {
            console.error("Failed to delete user from Clerk:", err);
            return NextResponse.json(
                { error: "Failed to delete user from Clerk." },
                { status: 500 }
            );
        }

        // Step 4: Check for matching user in Prisma DB
        const dbUser = await prisma.userProfile.findUnique({
            where: { clerk_user_id: user },
        });

        if (dbUser) {
            try {
                await prisma.userProfile.delete({
                    where: { id: dbUser.id },
                });
                console.log(`Deleted user from database with ID: ${dbUser.id}`);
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

// // Optional: Add a PATCH endpoint for updating user data
// export async function PATCH(request: Request) {
//     try {
//         const user = await getCurrentUserProfile();

//         if (!user) {
//             return NextResponse.json(
//                 { error: "Unauthorized" },
//                 { status: 401 }
//             );
//         }

//         const body = await request.json();

//         // Validate and sanitize the update data
//         const allowedFields = ['firstName', 'lastName', 'username'];
//         const updateData = {};

//         for (const field of allowedFields) {
//             if (body[field] !== undefined) {
//                 updateData[field] = body[field];
//             }
//         }

//         if (Object.keys(updateData).length === 0) {
//             return NextResponse.json(
//                 { error: "No valid fields to update" },
//                 { status: 400 }
//             );
//         }

//         // Update in Clerk
//         const client = await clerkClient();
//         const updatedUser = await client.users.updateUser(user.id, updateData);

//         return NextResponse.json(
//             {
//                 message: "User updated successfully",
//                 user: {
//                     id: updatedUser.id,
//                     firstName: updatedUser.firstName,
//                     lastName: updatedUser.lastName,
//                     username: updatedUser.username,
//                 }
//             },
//             { status: 200 }
//         );

//     } catch (error) {
//         console.error("Error updating user:", error);

//         if (error instanceof Error && error.message.includes('auth')) {
//             return NextResponse.json(
//                 { error: "Authentication failed" },
//                 { status: 401 }
//             );
//         }

//         return NextResponse.json(
//             { error: "Failed to update user" },
//             { status: 500 }
//         );
//     }
// }
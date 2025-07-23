import { PrismaClient } from "@/generated/prisma";
import { currentUser } from "@clerk/nextjs/dist/types/server";  

export default async function getCurrentUserProfile(){

    const user = await currentUser()
    const prisma = new PrismaClient()

    if(!user) return null

    let profile = await prisma.userProfile.findUnique({
        where: {clerk_user_id : user.id}
    })

    if(!profile){
        profile = await prisma.userProfile.create({
            data: {
                clerk_user_id : user.id,
                email: user.emailAddresses[0].emailAddress,
            }
        })
    }

    return profile
}
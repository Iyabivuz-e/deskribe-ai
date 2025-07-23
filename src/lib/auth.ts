import { currentUser } from "@clerk/nextjs/dist/types/server";  
import { PrismaClient } from "@generated/prisma"

export default function getCurrentUserProfile(){
    const user = currentUser()
    const prisma = PrismaClient()

    if(!user) return null

}
import { NextResponse } from "next/server";
import getCurrentUserProfile from "@/lib/auth";

export async function GET() {

    try {
        const user = await getCurrentUserProfile()
        return NextResponse.json({ "User": user }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ "Error": `Internal Server Down ${error}` }, { status: 500 })
    }
}

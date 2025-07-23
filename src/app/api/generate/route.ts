import { NextRequest, NextResponse } from "next/server";
import { generateInvoiceWithOllama } from "@/lib/ai";


export default function POST(request: NextRequest){

    try {
        const {input, industry } = request.json()
        if(!input){
            return NextResponse.json({"Error": `The input is required to generate invoice`}, {status: 500})
        }
        
    } catch (error) {
        return NextResponse.json({"Error": `Internal server error: ${error}`}, {status: 500})
    }
}
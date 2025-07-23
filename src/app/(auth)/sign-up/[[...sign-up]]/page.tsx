"use client";

import { SignUp } from "@clerk/nextjs"

export default function page() {

    return (
        <div className="flex flex-col space-y-4 mt-6 w-full">

            <SignUp />

        </div>
    );
};

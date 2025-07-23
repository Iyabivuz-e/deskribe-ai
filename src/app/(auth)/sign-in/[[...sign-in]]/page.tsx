"use client";

import { SignIn } from "@clerk/nextjs"

export default function page() {

    return (
        <div className="flex flex-col space-y-4 mt-6 w-full">

            <SignIn />

        </div>
    );
};

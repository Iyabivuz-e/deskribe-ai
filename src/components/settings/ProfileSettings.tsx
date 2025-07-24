"use client"
import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { User } from 'lucide-react'
import { Button } from '../ui/button'
import { useUser } from '@clerk/nextjs'

export default function ProfileSettings() {

    const { isLoaded, isSignedIn, user } = useUser();
    if (!isLoaded || !isSignedIn) return null

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        Profile Settings
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium">
                                Full Name
                            </label>
                            <div className="mt-1 p-2 bg-muted/30 rounded-md">
                                {user.fullName}
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium">Email</label>
                            <div className="mt-1 p-2 bg-muted/30 rounded-md">
                                {user.primaryEmailAddress?.emailAddress}
                            </div>
                        </div>
                    </div>
                    <Button variant="outline">Edit Profile</Button>
                </CardContent>
            </Card>
        </>
    )
}

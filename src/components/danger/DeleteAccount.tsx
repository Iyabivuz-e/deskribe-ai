"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'

export default function DeleteAccount() {

    const [showModal, setShowModal] = useState(false);

    const handleDeleteAccount = async () => {
        try {
            const res = await fetch("/api/profile", {
                method: "DELETE",
            });

            if (res.ok) {
                alert("Account deleted.");
                window.location.href = "/";
            } else {
                const error = await res.json();
                alert("Error: " + error?.error || "Failed to delete.");
            }
        } catch (err) {
            console.error("Deletion failed:", err);
            alert("Something went wrong.");
        }
    };
    return (
        <>
            <Card className="border-destructive/50">
                <CardHeader>
                    <CardTitle className="text-destructive">
                        Danger Zone
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h4 className="font-medium text-destructive">
                                Delete Account
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                Permanently delete your account and all data
                            </p>
                        </div>
                        <Button
                            onClick={() => setShowModal(true)}
                            variant="destructive" size="sm">

                            Delete Account
                        </Button>


                        {showModal && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-lg max-w-sm w-full">
                                    <h2 className="text-lg font-semibold mb-4 text-red-600">
                                        Confirm Account Deletion
                                    </h2>
                                    <p className="text-sm mb-6">
                                        Are you sure you want to delete your account? This action cannot
                                        be undone.
                                    </p>
                                    <div className="flex justify-end gap-2">
                                        <Button variant="default"
                                            onClick={() => setShowModal(false)}
                                            className="px-4 py-2 rounded border"
                                        >
                                            Cancel
                                        </Button>
                                        <Button variant="destructive" size="sm"

                                            onClick={async () => {
                                                setShowModal(false);
                                                await handleDeleteAccount();
                                            }}
                                            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                                        >
                                            Yes, Delete
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

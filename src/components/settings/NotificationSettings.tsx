"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Bell } from 'lucide-react'
import { Button } from '../ui/button'

export default function NotificationSettings() {
    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bell className="h-5 w-5" />
                        Notifications
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-medium">Email Notifications</h4>
                                <p className="text-sm text-muted-foreground">
                                    Receive updates about your account
                                </p>
                            </div>
                            <Button variant="outline" size="sm">
                                Configure
                            </Button>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-medium">Usage Alerts</h4>
                                <p className="text-sm text-muted-foreground">
                                    Get notified when approaching limits
                                </p>
                            </div>
                            <Button variant="outline" size="sm">
                                Configure
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

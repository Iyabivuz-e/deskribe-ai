"use client"
import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Palette } from 'lucide-react'
import { ThemeSwitcher } from '../theme-switcher'

export default function ThemeSettings() {
    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Palette className="h-5 w-5" />
                        Appearance
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h4 className="font-medium">Theme</h4>
                            <p className="text-sm text-muted-foreground">
                                Choose your preferred theme
                            </p>
                        </div>
                        <ThemeSwitcher />
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

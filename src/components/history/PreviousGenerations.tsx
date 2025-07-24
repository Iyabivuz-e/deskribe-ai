import React, { useEffect, useState } from 'react'
import { Button } from '../ui/button'
import { TabsContent } from '@radix-ui/react-tabs'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'

interface History{
    id: string,
    input_text: string,
    output_text: string,
}

export default function PreviousGenerations() {

    const [history, setHistory] = useState([])

    useEffect(() => {
        const fetchHistory = async () => {
            const res = await fetch('/api/history')
            const data = await res.json()
            setHistory(data)
        }
        fetchHistory()
    }, [])
    return (
        <><TabsContent value="history" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>Generation History ({history.length})</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-slate-500 dark:text-slate-400">
                        <div className='grid grid-cols-2 gap-x-4 max-md:grid-cols-1'>
                            {history.map((hist:History) => (
                                <div key={hist.id} className="space-y-4 pb-6">
                                    <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-md">
                                        <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
                                            Original Description
                                        </h4>
                                        <p>{hist?.input_text}</p>
                                    </div>
                                    <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-md border border-blue-100 dark:border-blue-900/50">
                                        <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
                                            Professional Line Item
                                        </h4>
                                        <p className="font-medium">{hist?.output_text}</p>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        <Button variant="outline" size="sm">
                                            Copy to Clipboard
                                        </Button>
                                        <Button variant="outline" size="sm">
                                            Delete
                                        </Button>
                                        <Button variant="outline" size="sm">
                                            Edit
                                        </Button>
                                    </div>
                                </div>

                            ))}
                        </div>
                    </p>
                </CardContent>
            </Card>
        </TabsContent>

        </>
    )
}

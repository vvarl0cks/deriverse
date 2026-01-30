'use client';

import { PositionsTable } from '@/components/positions/PositionsTable';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function PositionsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Position Management</h1>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Active Positions</CardTitle>
                </CardHeader>
                <CardContent>
                    <PositionsTable />
                </CardContent>
            </Card>

            {/* Placeholder for Open Orders - similar structure */}
            <Card>
                <CardHeader>
                    <CardTitle>Open Orders</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground text-sm">
                    No open orders.
                </CardContent>
            </Card>
        </div>
    );
}

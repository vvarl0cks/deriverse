'use client';

import { RiskMetrics } from '@/components/analytics/RiskMetrics';
import { PerformanceChart } from '@/components/dashboard/PerformanceChart';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Advanced Analytics</h1>
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-4">Risk Overview</h2>
                <RiskMetrics />
            </div>

            <div className="grid gap-6">
                <h2 className="text-xl font-semibold mt-4">Equity Curve</h2>
                <PerformanceChart />
            </div>
        </div>
    );
}

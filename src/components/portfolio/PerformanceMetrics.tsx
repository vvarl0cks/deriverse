'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { formatCurrency, formatPercentage } from '@/lib/utils/format';

export function PerformanceMetrics() {
    const metrics = [
        { label: 'Total Value', value: 11234.56, type: 'currency' },
        { label: 'Unrealized P&L', value: 450.20, type: 'currency', positive: true },
        { label: 'Realized P&L (30d)', value: 1250.00, type: 'currency', positive: true },
        { label: 'Day Change', value: 2.5, type: 'percentage', positive: true },
        { label: 'Best Performer', value: 'SOL (+15%)', type: 'text' },
        { label: 'Worst Performer', value: 'JUP (-5%)', type: 'text' },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {metrics.map((metric) => (
                <Card key={metric.label}>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            {metric.label}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${metric.positive === true ? 'text-green-500' :
                                metric.positive === false ? 'text-red-500' : ''
                            }`}>
                            {metric.type === 'currency' && formatCurrency(metric.value as number)}
                            {metric.type === 'percentage' && formatPercentage(metric.value as number)}
                            {metric.type === 'text' && metric.value}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

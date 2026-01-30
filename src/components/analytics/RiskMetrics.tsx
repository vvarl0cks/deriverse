'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { formatPercentage, formatCurrency } from '@/lib/utils/format';

export function RiskMetrics() {
    const metrics = [
        { label: 'Sharpe Ratio', value: 1.8, type: 'number' },
        { label: 'Max Drawdown', value: -12.5, type: 'percentage', negative: true },
        { label: 'Long/Short Ratio', value: '60/40', type: 'text' },
        { label: 'Avg Win/Loss', value: 2.1, type: 'number' },
        { label: 'Consecutive Wins', value: 4, type: 'number' },
        { label: 'Consecutive Losses', value: 2, type: 'number', negative: true },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-3">
            {metrics.map((metric) => (
                <Card key={metric.label}>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            {metric.label}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {metric.type === 'percentage' && formatPercentage(metric.value as number)}
                            {metric.type === 'currency' && formatCurrency(metric.value as number)}
                            {metric.type === 'number' && metric.value}
                            {metric.type === 'text' && metric.value}
                        </div>
                        {metric.value === '60/40' && (
                            <div className="h-2 w-full mt-2 bg-red-500 rounded-full overflow-hidden flex">
                                <div className="h-full bg-green-500 w-[60%]"></div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

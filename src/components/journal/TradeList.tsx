'use client';

import { useTradeStore } from '@/store/useTradeStore';
import { formatDate, formatCurrency, formatPercentage } from '@/lib/utils/format';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export function TradeList() {
    const { trades, isLoading } = useTradeStore();

    if (isLoading) {
        return <div>Loading trades...</div>;
    }

    if (trades.length === 0) {
        return (
            <Card>
                <CardContent className="flex h-32 items-center justify-center text-muted-foreground">
                    No trades recorded yet. Start by logging a trade.
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-4">
            {trades.map((trade) => (
                <Card key={trade.id} className="overflow-hidden">
                    <div className="flex items-center justify-between p-4 bg-secondary/10">
                        <div className="flex items-center gap-4">
                            <Badge variant={trade.direction === 'Long' ? 'default' : 'destructive'}>
                                {trade.direction}
                            </Badge>
                            <span className="font-bold">{trade.assetSymbol}</span>
                            <span className="text-sm text-muted-foreground">{formatDate(trade.openTime)}</span>
                        </div>
                        <div className={`font-bold ${trade.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {formatCurrency(trade.pnl)} ({formatPercentage(trade.pnlPercentage)})
                        </div>
                    </div>
                    <CardContent className="grid grid-cols-2 gap-4 p-4 text-sm md:grid-cols-4">
                        <div>
                            <span className="text-muted-foreground">Entry Price</span>
                            <div className="font-medium">{formatCurrency(trade.entryPrice)}</div>
                        </div>
                        <div>
                            <span className="text-muted-foreground">Size</span>
                            <div className="font-medium">{trade.size}</div>
                        </div>
                        <div>
                            <span className="text-muted-foreground">Leverage</span>
                            <div className="font-medium">{trade.leverage}x</div>
                        </div>
                        <div>
                            <span className="text-muted-foreground">Status</span>
                            <div className="font-medium capitalize">{trade.status}</div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

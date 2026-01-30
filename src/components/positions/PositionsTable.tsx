'use client';

import { usePositionStore } from '@/store/usePositionStore';
import { formatCurrency, formatPercentage, formatNumber } from '@/lib/utils/format';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function PositionsTable() {
    const { positions, closePosition, isLoading } = usePositionStore();

    if (isLoading) return <div>Loading positions...</div>;

    if (positions.length === 0) {
        return (
            <Card>
                <CardContent className="flex h-32 items-center justify-center text-muted-foreground">
                    No active positions.
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="rounded-md border">
            <div className="relative w-full overflow-auto">
                <table className="w-full caption-bottom text-sm text-left">
                    <thead className="[&_tr]:border-b">
                        <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                            <th className="h-10 px-4 align-middle font-medium text-muted-foreground">Asset</th>
                            <th className="h-10 px-4 align-middle font-medium text-muted-foreground">Side</th>
                            <th className="h-10 px-4 align-middle font-medium text-muted-foreground">Size</th>
                            <th className="h-10 px-4 align-middle font-medium text-muted-foreground">Entry Price</th>
                            <th className="h-10 px-4 align-middle font-medium text-muted-foreground">Mark Price</th>
                            <th className="h-10 px-4 align-middle font-medium text-muted-foreground">Liq. Price</th>
                            <th className="h-10 px-4 align-middle font-medium text-muted-foreground">P&L</th>
                            <th className="h-10 px-4 align-middle font-medium text-muted-foreground text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="[&_tr:last-child]:border-0">
                        {positions.map((position) => (
                            <tr key={position.assetSymbol} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <td className="p-4 align-middle font-bold">{position.assetSymbol}</td>
                                <td className="p-4 align-middle">
                                    <Badge variant={position.direction === 'Long' ? 'default' : 'destructive'}>
                                        {position.direction} {position.leverage}x
                                    </Badge>
                                </td>
                                <td className="p-4 align-middle">{formatNumber(position.size)}</td>
                                <td className="p-4 align-middle">{formatCurrency(position.entryPrice)}</td>
                                <td className="p-4 align-middle">{formatCurrency(position.markPrice)}</td>
                                <td className="p-4 align-middle text-orange-500">{formatCurrency(position.liquidationPrice)}</td>
                                <td className="p-4 align-middle">
                                    <div className={position.unrealizedPnl >= 0 ? 'text-green-500' : 'text-red-500'}>
                                        {formatCurrency(position.unrealizedPnl)}
                                        <span className="text-xs ml-1 block opacity-80">
                                            ({formatPercentage(position.unrealizedPnlPercentage)})
                                        </span>
                                    </div>
                                </td>
                                <td className="p-4 align-middle text-right">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => closePosition(position.assetSymbol)}
                                    >
                                        Close
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

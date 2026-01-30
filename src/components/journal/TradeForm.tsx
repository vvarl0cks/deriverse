'use client';

import { useState } from 'react';
import { useTradeStore } from '@/store/useTradeStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Trade, TradeDirection, TradeStatus } from '@/types/trade';

export function TradeForm() {
    const addTrade = useTradeStore((state) => state.addTrade);
    const [formData, setFormData] = useState({
        assetSymbol: 'SOL-PERP',
        direction: 'Long' as TradeDirection,
        entryPrice: '',
        size: '',
        leverage: '1',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newTrade: Trade = {
            id: crypto.randomUUID(),
            txHash: 'manual-' + Date.now(),
            assetSymbol: formData.assetSymbol,
            direction: formData.direction,
            entryPrice: parseFloat(formData.entryPrice),
            size: parseFloat(formData.size),
            leverage: parseFloat(formData.leverage),
            collateral: (parseFloat(formData.entryPrice) * parseFloat(formData.size)) / parseFloat(formData.leverage),
            pnl: 0,
            pnlPercentage: 0,
            fee: 0,
            openTime: Date.now(),
            status: 'Open' as TradeStatus,
        };
        addTrade(newTrade);
        // Reset form
        setFormData({ ...formData, entryPrice: '', size: '' });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Log New Trade</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Asset</label>
                            <Input
                                value={formData.assetSymbol}
                                onChange={(e) => setFormData({ ...formData, assetSymbol: e.target.value })}
                                placeholder="e.g. SOL-PERP"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Direction</label>
                            <div className="flex gap-2">
                                <Button
                                    type="button"
                                    variant={formData.direction === 'Long' ? 'default' : 'outline'}
                                    onClick={() => setFormData({ ...formData, direction: 'Long' })}
                                    className="w-full"
                                >
                                    Long
                                </Button>
                                <Button
                                    type="button"
                                    variant={formData.direction === 'Short' ? 'destructive' : 'outline'}
                                    onClick={() => setFormData({ ...formData, direction: 'Short' })}
                                    className="w-full"
                                >
                                    Short
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Entry Price</label>
                            <Input
                                type="number"
                                value={formData.entryPrice}
                                onChange={(e) => setFormData({ ...formData, entryPrice: e.target.value })}
                                placeholder="0.00"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Size</label>
                            <Input
                                type="number"
                                value={formData.size}
                                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                                placeholder="0.00"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Leverage</label>
                            <Input
                                type="number"
                                value={formData.leverage}
                                onChange={(e) => setFormData({ ...formData, leverage: e.target.value })}
                                placeholder="1x"
                            />
                        </div>
                    </div>

                    <Button type="submit" className="w-full">
                        Log Trade
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}

'use client';

import { Briefcase, TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { PerformanceChart } from '@/components/dashboard/PerformanceChart';
import { TradeList } from '@/components/journal/TradeList'; // Leveraging generic list for "Recent Trades"

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Portfolio Value"
          value="$11,234.56"
          icon={DollarSign}
          trend={{ value: 12.5, label: 'from last month' }}
        />
        <StatsCard
          title="Total P&L"
          value="+$2,345.00"
          icon={TrendingUp}
          description="All time realized P&L"
          className="bg-green-50/50 dark:bg-green-900/20"
        />
        <StatsCard
          title="Win Rate"
          value="65.4%"
          icon={Activity}
          description="Last 30 days"
        />
        <StatsCard
          title="Open Positions"
          value="3"
          icon={Briefcase}
          description="2 Long, 1 Short"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <PerformanceChart />
        <div className="col-span-3">
          <h2 className="mb-4 text-lg font-semibold">Recent Trades</h2>
          <TradeList />
        </div>
      </div>
    </div>
  );
}

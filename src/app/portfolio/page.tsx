import { AllocationChart } from '@/components/portfolio/AllocationChart';
import { PerformanceMetrics } from '@/components/portfolio/PerformanceMetrics';
import { PerformanceChart } from '@/components/dashboard/PerformanceChart';

export default function PortfolioPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Portfolio Analysis</h1>
            </div>

            <PerformanceMetrics />

            <div className="grid gap-6 md:grid-cols-2">
                <AllocationChart />
                <PerformanceChart />
            </div>
        </div>
    );
}

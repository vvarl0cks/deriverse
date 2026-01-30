import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string;
    icon: LucideIcon;
    description?: string;
    trend?: {
        value: number;
        label: string;
    };
    className?: string;
}

export function StatsCard({
    title,
    value,
    icon: Icon,
    description,
    trend,
    className,
}: StatsCardProps) {
    return (
        <Card className={cn('bg-black/30 backdrop-blur-md border-white/10 shadow-lg text-white', className)}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-200">{title}</CardTitle>
                <Icon className="h-4 w-4 text-slate-300" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                {(description || trend) && (
                    <p className="text-xs text-slate-300 mt-1">
                        {trend && (
                            <span
                                className={cn(
                                    'mr-1 font-medium',
                                    trend.value > 0 ? 'text-green-400' : 'text-red-400'
                                )}
                            >
                                {trend.value > 0 ? '+' : ''}
                                {trend.value}%
                            </span>
                        )}
                        {description}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}

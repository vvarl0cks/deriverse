import { TradeForm } from '@/components/journal/TradeForm';
import { TradeList } from '@/components/journal/TradeList';

export default function JournalPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Trade Journal</h1>
            </div>

            <div className="grid gap-6 md:grid-cols-[350px_1fr]">
                <div className="space-y-6">
                    <TradeForm />
                </div>
                <div className="space-y-6">
                    <TradeList />
                </div>
            </div>
        </div>
    );
}

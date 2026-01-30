import Link from 'next/link';
import { LayoutDashboard, BookOpen, PieChart, ArrowLeftRight, LineChart, Settings } from 'lucide-react';

const navItems = [
    { label: 'Dashboard', href: '/', icon: LayoutDashboard },
    { label: 'Journal', href: '/journal', icon: BookOpen },
    { label: 'Portfolio', href: '/portfolio', icon: PieChart },
    { label: 'Positions', href: '/positions', icon: ArrowLeftRight },
    { label: 'Analytics', href: '/analytics', icon: LineChart },
];

export function Sidebar() {
    return (
        <aside className="h-[calc(100vh-4rem)] w-64 border-r border-white/10 bg-black/20 backdrop-blur-md hidden md:block">
            <nav className="flex flex-col gap-2 p-4">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 transition-colors"
                    >
                        <item.icon className="h-5 w-5 text-slate-300" />
                        {item.label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}

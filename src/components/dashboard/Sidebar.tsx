"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    FileText,
    BarChart3,
    TrendingUp,
    PieChart,
    Settings,
    LogOut,
    Layers
} from "lucide-react";

const navItems = [
    { label: "Overview", icon: LayoutDashboard, href: "/dashboard" },
    { label: "Financials", icon: FileText, href: "/dashboard/financials" },
    { label: "Ratios & Trends", icon: TrendingUp, href: "/dashboard/ratios" },
    { label: "Valuation", icon: BarChart3, href: "/dashboard/valuation" },
    { label: "Modeling", icon: Layers, href: "/dashboard/modeling" },
    { label: "Budgeting", icon: PieChart, href: "/dashboard/budgeting" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 border-r border-white/10 bg-[#0a0a0a] flex flex-col h-screen fixed left-0 top-0 z-40">
            <div className="p-6 flex items-center gap-3 border-b border-white/5">
                <div className="w-8 h-8 rounded-lg bg-white/5 p-1.5 border border-white/10">
                    <img src="/logo.png" alt="Capintel" className="w-full h-full object-contain" />
                </div>
                <span className="font-bold text-lg tracking-tight text-white">Capintel</span>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-2">
                    Modules
                </div>
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                                isActive
                                    ? "bg-blue-600/10 text-blue-400 border border-blue-600/20"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                            )}
                        >
                            <item.icon className={cn("w-4 h-4", isActive ? "text-blue-400" : "text-gray-500")} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-white/5">
                <button className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
                    <Settings className="w-4 h-4" />
                    Settings
                </button>
                <button className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-red-400/80 hover:text-red-400 hover:bg-red-500/10 transition-colors mt-1">
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </div>
        </aside>
    );
}

"use client";

import { useEffect, useState } from "react";
import { getBudgetItems, BudgetLineItem } from "@/lib/budgeting";
import { BudgetProgress } from "@/components/dashboard/budgeting/BudgetProgress";
import { Loader2, TrendingDown, TrendingUp, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BudgetingPage() {
    const [items, setItems] = useState<BudgetLineItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getBudgetItems().then((res) => {
            setItems(res);
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="h-96 flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-blue-500" /></div>;

    // Calculate Aggregates
    const totalBudget = items.reduce((sum, item) => sum + item.budgeted, 0);
    const totalActual = items.reduce((sum, item) => sum + item.actual, 0);
    const totalVariance = totalActual - totalBudget;
    const utilization = (totalActual / totalBudget) * 100;

    // Group by Category
    const categories = Array.from(new Set(items.map(i => i.category)));

    return (
        <div className="space-y-8 animate-in fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Budget vs Actuals</h2>
                    <p className="text-gray-400 text-sm">FY2024 Variance Analysis & Cost Tracking</p>
                </div>
                <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300">
                    FY2024 Q4 • USD
                </div>
            </div>

            {/* High Level Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                    <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Total Budget</div>
                    <div className="text-3xl font-bold text-white">${(totalBudget / 1e6).toFixed(2)}M</div>
                </div>

                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                    <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Total Spent</div>
                    <div className={cn("text-3xl font-bold", totalActual > totalBudget ? "text-red-400" : "text-white")}>
                        ${(totalActual / 1e6).toFixed(2)}M
                    </div>
                    <div className="mt-2 text-xs flex items-center gap-1 text-gray-400">
                        <div className="h-1.5 w-24 bg-gray-700 rounded-full overflow-hidden">
                            <div className={cn("h-full rounded-full", totalActual > totalBudget ? "bg-red-500" : "bg-blue-500")} style={{ width: `${Math.min(100, utilization)}%` }} />
                        </div>
                        {utilization.toFixed(1)}% Used
                    </div>
                </div>

                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                    <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Net Variance</div>
                    <div className={cn("text-3xl font-bold flex items-center gap-2", totalVariance > 0 ? "text-red-400" : "text-green-400")}>
                        {totalVariance > 0 ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
                        ${Math.abs(totalVariance / 1000).toFixed(0)}k
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                        {totalVariance > 0 ? "Over Budget" : "Under Budget"}
                    </p>
                </div>
            </div>

            {/* Breakdown by Category */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {categories.map(cat => {
                    const catItems = items.filter(i => i.category === cat);
                    return (
                        <section key={cat} className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                            <h3 className="text-lg font-semibold text-white mb-6 border-b border-white/10 pb-2">{cat}</h3>
                            <div className="space-y-6">
                                {catItems.map(item => (
                                    <BudgetProgress
                                        key={item.id}
                                        label={item.name}
                                        budget={item.budgeted}
                                        actual={item.actual}
                                        currency={item.currency === 'USD' ? '$' : '₹'}
                                    />
                                ))}
                            </div>
                        </section>
                    )
                })}
            </div>
        </div>
    );
}

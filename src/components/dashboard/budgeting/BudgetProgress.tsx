"use client";

import { cn } from "@/lib/utils";

interface BudgetProgressProps {
    label: string;
    budget: number;
    actual: number;
    currency?: string;
}

export function BudgetProgress({ label, budget, actual, currency = "$" }: BudgetProgressProps) {
    const percentage = Math.min(100, (actual / budget) * 100);
    const isOverBudget = actual > budget;

    // Format numbers (e.g. 500k)
    const format = (n: number) => {
        if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
        return n.toString();
    };

    return (
        <div className="space-y-2">
            <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-300">{label}</span>
                <span className={cn("font-mono", isOverBudget ? "text-red-400" : "text-gray-400")}>
                    {currency}{format(actual)} <span className="text-gray-600">/ {currency}{format(budget)}</span>
                </span>
            </div>

            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div
                    className={cn("h-full rounded-full transition-all duration-500",
                        isOverBudget ? "bg-red-500" : "bg-blue-500"
                    )}
                    style={{ width: `${percentage}%` }}
                />
            </div>

            {isOverBudget && (
                <p className="text-[10px] text-red-500 text-right">
                    Over by {currency}{format(actual - budget)}
                </p>
            )}
        </div>
    );
}

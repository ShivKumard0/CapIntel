"use client";

import { FinancialStatement } from "@/lib/types";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface StatementTableProps {
    data: FinancialStatement[];
    currency: string;
}

export function StatementTable({ data, currency }: StatementTableProps) {
    // Helper to format large numbers
    const formatNumber = (num: number) => {
        if (!num) return "-";
        // Convert to Cr if INR (approx), or just formatting
        // For universal, let's stick to Billions/Millions based on size
        const absNum = Math.abs(num);

        if (absNum >= 1e9) return (num / 1e9).toFixed(2) + "B";
        if (absNum >= 1e6) return (num / 1e6).toFixed(2) + "M";
        return num.toLocaleString();
    };

    const getGrowth = (current: number, periods: FinancialStatement[], index: number, key: keyof FinancialStatement) => {
        if (index === 0) return 0;
        const prev = periods[index - 1][key] as number;
        if (!prev) return 0;
        return ((current - prev) / prev) * 100;
    };

    const rows = [
        { label: "Total Revenue", key: "revenue", highlight: true },
        { label: "Cost of Revenue", key: "costOfRevenue", highlight: false },
        { label: "Gross Profit", key: "grossProfit", highlight: true },
        { label: "Operating Expenses", key: "operatingExpenses", highlight: false },
        { label: "EBIT", key: "ebit", highlight: true },
        { label: "Net Income", key: "netIncome", highlight: true },
        { label: "Operating Cash Flow", key: "operatingCashFlow", highlight: false },
        { label: "Free Cash Flow", key: "freeCashFlow", highlight: true },
    ] as const;

    return (
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5">
            <table className="w-full text-sm text-left">
                <thead>
                    <tr className="border-b border-white/10 text-gray-400 uppercase text-xs tracking-wider">
                        <th className="p-4 font-medium sticky left-0 bg-[#0F0F0F] z-10 w-48">Line Item ({currency})</th>
                        {data.map((period) => (
                            <th key={period.date} className="p-4 font-medium text-right min-w-[120px]">
                                {format(new Date(period.date), "yyyy")}
                            </th>
                        ))}
                        <th className="p-4 font-medium text-right w-24">Trend</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                    {rows.map((row) => (
                        <tr key={row.key} className={cn("hover:bg-white/5 transition-colors group")}>
                            <td className={cn(
                                "p-4 sticky left-0 bg-[#0a0a0a] group-hover:bg-[#1a1a1a] transition-colors border-r border-white/5 z-10",
                                row.highlight ? "text-white font-semibold" : "text-gray-400 pl-8"
                            )}>
                                {row.label}
                            </td>
                            {data.map((period, i) => {
                                const val = period[row.key] as number;
                                const growth = getGrowth(val, data, i, row.key);

                                return (
                                    <td key={period.date} className="p-4 text-right relative">
                                        <span className={cn(row.highlight ? "text-gray-200" : "text-gray-400")}>
                                            {formatNumber(val)}
                                        </span>
                                        {i > 0 && Math.abs(growth) > 1 && (
                                            <span className={cn(
                                                "absolute top-2 right-2 text-[10px] hidden group-hover:block",
                                                growth > 0 ? "text-green-500" : "text-red-500"
                                            )}>
                                                {growth > 0 ? "+" : ""}{growth.toFixed(1)}%
                                            </span>
                                        )}
                                    </td>
                                );
                            })}
                            <td className="p-4">
                                {/* Simple Sparkline simulation */}
                                <div className="flex items-end gap-0.5 h-6 w-full opacity-50">
                                    {data.map((p) => {
                                        const v = p[row.key] as number;
                                        const max = Math.max(...data.map(d => d[row.key] as number));
                                        const h = Math.max(10, (v / max) * 100);
                                        return (
                                            <div
                                                key={p.date}
                                                className={cn("flex-1 rounded-t-sm", row.highlight ? "bg-blue-500" : "bg-gray-600")}
                                                style={{ height: `${h}%` }}
                                            />
                                        );
                                    })}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

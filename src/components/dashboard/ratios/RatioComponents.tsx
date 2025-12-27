"use client";

import { RatioMetric } from "@/lib/ratios";
import { ArrowUpRight, ArrowDownRight, Minus, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface RatioCardProps {
    metric: RatioMetric;
}

export function RatioCard({ metric }: RatioCardProps) {
    const isPositive = metric.trend === 'up'; // Simplified logic, for Debt 'down' is usually good but let's stick to trend direction

    // Color logic: Some metrics falling is bad (Margin), some rising is bad (NPA). 
    // For simplicity: We'll assume 'up' is Green, 'down' is Red, unless overridden manually later.
    const colorClass = metric.yoyChange >= 0 ? "text-green-400" : "text-red-400";
    const bgClass = metric.yoyChange >= 0 ? "bg-green-500/10" : "bg-red-500/10";
    const Icon = metric.yoyChange > 0 ? ArrowUpRight : metric.yoyChange < 0 ? ArrowDownRight : Minus;

    return (
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-medium text-gray-400">{metric.label}</h3>
                        <Info className="w-3.5 h-3.5 text-gray-600 cursor-help" />
                    </div>
                    <div className="flex items-end gap-3">
                        <span className="text-2xl font-bold text-white">{metric.value}{metric.unit}</span>
                        <span className={cn("flex items-center text-xs font-semibold px-1.5 py-0.5 rounded", bgClass, colorClass)}>
                            <Icon className="w-3 h-3 mr-1" />
                            {Math.abs(metric.yoyChange)}%
                        </span>
                    </div>
                </div>
            </div>

            {/* Mini Sparkline Area Chart */}
            <div className="h-16 w-full opacity-50 group-hover:opacity-80 transition-opacity">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={metric.history}>
                        <defs>
                            <linearGradient id={`gradient-${metric.id}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={metric.yoyChange >= 0 ? "#4ade80" : "#f87171"} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={metric.yoyChange >= 0 ? "#4ade80" : "#f87171"} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke={metric.yoyChange >= 0 ? "#4ade80" : "#f87171"}
                            fill={`url(#gradient-${metric.id})`}
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export function TrendChartLarge({ metric }: { metric: RatioMetric }) {
    return (
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 h-[300px]">
            <h3 className="text-sm font-medium text-gray-400 mb-6">{metric.label} - 5 Year Trend</h3>
            <ResponsiveContainer width="100%" height="80%">
                <AreaChart data={metric.history}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="year" stroke="#525252" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#525252" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}${metric.unit}`} />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#171717', border: '1px solid #333' }}
                        itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}

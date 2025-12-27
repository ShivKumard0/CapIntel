"use client";

import { cn } from "@/lib/utils";

interface SensitivityHeatmapProps {
    baseWacc: number;
    baseGrowth: number;
    currentPrice: number;
    calculateValue: (w: number, g: number) => number;
}

export function SensitivityHeatmap({ baseWacc, baseGrowth, currentPrice, calculateValue }: SensitivityHeatmapProps) {
    // Generate Matrix: WACC (Rows) x Growth (Cols)
    // Range: WACC +/- 1% in 0.5% steps
    // Range: Growth +/- 1% in 0.5% steps

    const waccSteps = [baseWacc - 1.0, baseWacc - 0.5, baseWacc, baseWacc + 0.5, baseWacc + 1.0];
    const growthSteps = [baseGrowth - 1.0, baseGrowth - 0.5, baseGrowth, baseGrowth + 0.5, baseGrowth + 1.0];

    return (
        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl overflow-x-auto">
            <h3 className="text-sm font-medium text-gray-400 mb-4">Sensitivity Analysis (Share Price)</h3>

            <table className="w-full border-collapse">
                <thead>
                    <tr>
                        <th className="p-2 text-xs text-gray-500 font-normal border-b border-transparent">WACC \ Growth</th>
                        {growthSteps.map(g => (
                            <th key={g} className="p-2 text-xs text-gray-300 font-medium border-b border-white/10">
                                {g.toFixed(1)}%
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {waccSteps.map(w => (
                        <tr key={w}>
                            <td className="p-2 text-xs text-gray-300 font-medium border-r border-white/10 text-center">
                                {w.toFixed(1)}%
                            </td>
                            {growthSteps.map(g => {
                                const val = calculateValue(w, g);
                                const diff = ((val - currentPrice) / currentPrice);
                                // Color logic
                                let bg = "bg-gray-800";
                                if (diff > 0.2) bg = "bg-green-500/40 text-green-100";
                                else if (diff > 0.05) bg = "bg-green-500/20 text-green-200";
                                else if (diff > -0.05) bg = "bg-gray-700 text-gray-300";
                                else if (diff > -0.2) bg = "bg-red-500/20 text-red-200";
                                else bg = "bg-red-500/40 text-red-100";

                                return (
                                    <td key={`${w}-${g}`} className="p-1">
                                        <div className={cn("w-full h-10 flex items-center justify-center rounded text-sm font-semibold transition-transform hover:scale-105 cursor-default", bg)}>
                                            {val.toFixed(0)}
                                        </div>
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

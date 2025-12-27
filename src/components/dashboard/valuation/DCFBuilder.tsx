"use client";

import { DCFModel } from "@/lib/valuation";
import { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider"; // We assume we have a Slider or use native input
import { ArrowRight, RefreshCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface DCFBuilderProps {
    initialData: DCFModel;
}

function calculateIntrinsicValue(
    flows: number[],
    wacc: number,
    growth: number,
    shares: number,
    debt: number
) {
    const discountRate = wacc / 100;
    const g = growth / 100;

    // 1. PV of Explicit Period
    let pvExplicit = 0;
    flows.forEach((fcf, i) => {
        pvExplicit += fcf / Math.pow(1 + discountRate, i + 1);
    });

    // 2. Terminal Value
    const lastFCF = flows[flows.length - 1];
    const terminalValue = (lastFCF * (1 + g)) / (discountRate - g);
    const pvTerminal = terminalValue / Math.pow(1 + discountRate, flows.length);

    // 3. Enterprise Value
    const enterpriseValue = pvExplicit + pvTerminal;

    // 4. Equity Value
    const equityValue = enterpriseValue - debt;

    // 5. Per Share
    return Math.max(0, equityValue / shares);
}

export function DCFBuilder({ initialData }: DCFBuilderProps) {
    const [wacc, setWacc] = useState(initialData.wacc);
    const [growth, setGrowth] = useState(initialData.terminalGrowthRate);
    const [valuation, setValuation] = useState(0);

    useEffect(() => {
        const val = calculateIntrinsicValue(
            initialData.freeCashFlows,
            wacc,
            growth,
            initialData.sharesOutstanding,
            initialData.netDebt
        );
        setValuation(val);
    }, [wacc, growth, initialData]);

    const upside = ((valuation - initialData.currentPrice) / initialData.currentPrice) * 100;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
            {/* Controls */}
            <div className="space-y-8 p-6 bg-white/5 border border-white/10 rounded-2xl">
                <h3 className="text-lg font-semibold text-white mb-4">Assumptions</h3>

                {/* WACC Control */}
                <div className="space-y-4">
                    <div className="flex justify-between">
                        <label className="text-sm text-gray-400">WACC (Discount Rate)</label>
                        <span className="text-sm font-bold text-blue-400">{wacc.toFixed(1)}%</span>
                    </div>
                    <input
                        type="range"
                        min="8" max="18" step="0.1"
                        value={wacc}
                        onChange={(e) => setWacc(parseFloat(e.target.value))}
                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <p className="text-xs text-gray-600">Cost of equity and debt weighted by capital structure.</p>
                </div>

                {/* Growth Control */}
                <div className="space-y-4">
                    <div className="flex justify-between">
                        <label className="text-sm text-gray-400">Terminal Growth Rate</label>
                        <span className="text-sm font-bold text-green-400">{growth.toFixed(1)}%</span>
                    </div>
                    <input
                        type="range"
                        min="1" max="6" step="0.1"
                        value={growth}
                        onChange={(e) => setGrowth(parseFloat(e.target.value))}
                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                    />
                    <p className="text-xs text-gray-600">Perpetual growth rate after year 5 (typically 2-4%).</p>
                </div>

                <div className="pt-6 border-t border-white/10">
                    <button
                        onClick={() => { setWacc(initialData.wacc); setGrowth(initialData.terminalGrowthRate); }}
                        className="flex items-center text-xs text-gray-500 hover:text-white transition-colors gap-2"
                    >
                        <RefreshCcw className="w-3 h-3" /> Reset to Base Case
                    </button>
                </div>
            </div>

            {/* Output Card */}
            <div className="flex flex-col justify-center items-center p-8 bg-gradient-to-br from-blue-900/10 to-purple-900/10 border border-white/10 rounded-2xl relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />

                <div className="text-center z-10 space-y-2">
                    <h4 className="text-sm uppercase tracking-widest text-gray-500">Intrinsic Value</h4>
                    <div className="text-5xl font-bold text-white tracking-tighter">
                        {String(initialData.currentPrice < 10000 ? '₹' : '')}
                        {valuation.toFixed(2)}
                    </div>
                    <div className={cn(
                        "flex items-center justify-center gap-2 text-sm font-semibold px-3 py-1 rounded-full w-fit mx-auto mt-2",
                        upside > 0 ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                    )}>
                        {upside > 0 ? "Undervalued by" : "Overvalued by"} {Math.abs(upside).toFixed(1)}%
                    </div>
                </div>

                <div className="w-full mt-12 space-y-2">
                    <div className="flex justify-between text-xs text-gray-500">
                        <span>Current Price</span>
                        <span>Target</span>
                    </div>
                    {/* Simple Bar Chart */}
                    <div className="h-3 bg-gray-800 rounded-full overflow-hidden relative">
                        <div
                            className="absolute top-0 bottom-0 bg-gray-500 w-1 transition-all duration-500"
                            style={{ left: `${Math.min(95, (initialData.currentPrice / (valuation * 1.5)) * 100)}%` }} // Normalized pos
                        />
                        <div
                            className="absolute top-0 bottom-0 bg-blue-500 w-full transition-all duration-500 origin-left"
                            style={{ width: `${Math.min(100, (valuation / (valuation * 1.5)) * 100)}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-xs font-mono text-gray-300">
                        <span>₹{initialData.currentPrice}</span>
                        <span>₹{valuation.toFixed(0)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

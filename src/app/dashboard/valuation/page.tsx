"use client";

import { useEffect, useState } from "react";
import { getValuationData, DCFModel, ComparableCompany } from "@/lib/valuation";
import { DCFBuilder } from "@/components/dashboard/valuation/DCFBuilder";
import { SensitivityHeatmap } from "@/components/dashboard/valuation/SensitivityHeatmap";
import { Loader2 } from "lucide-react";

export default function ValuationPage() {
    const [data, setData] = useState<{ dcf: DCFModel; comps: ComparableCompany[] } | null>(null);

    useEffect(() => {
        getValuationData("MOCK").then(setData);
    }, []);

    if (!data) return <div className="h-96 flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-blue-500" /></div>;

    // HACK: Re-implement calc logic here for Heatmap (or move to shared util)
    // For implementation speed, I'll inline a simple version for the heatmap prop
    const calcForHeatmap = (w: number, g: number) => {
        // Simplified DCF calc mirroring the component
        const discountRate = w / 100;
        const growthRate = g / 100;
        const flows = data.dcf.freeCashFlows;
        let pvExplicit = 0;
        flows.forEach((fcf, i) => pvExplicit += fcf / Math.pow(1 + discountRate, i + 1));
        const termVal = (flows[flows.length - 1] * (1 + growthRate)) / (discountRate - growthRate);
        const pvTerm = termVal / Math.pow(1 + discountRate, flows.length);
        return Math.max(0, (pvExplicit + pvTerm - data.dcf.netDebt) / data.dcf.sharesOutstanding);
    };

    return (
        <div className="space-y-8 animate-in fade-in">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Valuation Engine</h2>
                <p className="text-gray-400 text-sm">Interactive DCF Modeling & Relative Valuation</p>
            </div>

            {/* DCF Section */}
            <section className="bg-black/20 rounded-3xl p-1 border border-white/5">
                <div className="bg-[#0A0A0A] rounded-2xl p-6 md:p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-semibold text-white">Discounted Cash Flow (DCF)</h3>
                        <div className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
                            Base Case: ₹{data.dcf.currentPrice}
                        </div>
                    </div>

                    <DCFBuilder initialData={data.dcf} />
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Sensitivity */}
                <section>
                    <h3 className="text-lg font-semibold text-white mb-4">Sensitivity Matrix</h3>
                    <SensitivityHeatmap
                        baseWacc={data.dcf.wacc}
                        baseGrowth={data.dcf.terminalGrowthRate}
                        currentPrice={data.dcf.currentPrice}
                        calculateValue={calcForHeatmap}
                    />
                </section>

                {/* Comparables */}
                <section>
                    <h3 className="text-lg font-semibold text-white mb-4">Relative Valuation (Comps)</h3>
                    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead>
                                <tr className="bg-white/5 text-gray-400 border-b border-white/10">
                                    <th className="p-4 font-medium">Peer</th>
                                    <th className="p-4 font-medium text-right">P/E</th>
                                    <th className="p-4 font-medium text-right">EV/EBITDA</th>
                                    <th className="p-4 font-medium text-right">P/B</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {data.comps.map(comp => (
                                    <tr key={comp.ticker} className="hover:bg-white/5 transition-colors">
                                        <td className="p-4 font-medium text-white">{comp.ticker}</td>
                                        <td className="p-4 text-right text-gray-300">{comp.pe.toFixed(1)}x</td>
                                        <td className="p-4 text-right text-gray-300">{comp.evEbitda.toFixed(1)}x</td>
                                        <td className="p-4 text-right text-gray-300">{comp.pb.toFixed(1)}x</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </div>
    );
}

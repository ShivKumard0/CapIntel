"use client";

import { motion } from "framer-motion";
import { Sparkles, TrendingUp, AlertTriangle } from "lucide-react";

export function InsightsPanel() {
    return (
        <aside className="w-80 border-l border-white/10 bg-[#0a0a0a] h-screen fixed right-0 top-0 z-40 hidden xl:flex flex-col">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="font-semibold text-sm tracking-wide text-gray-200 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-500" />
                    Analyst Insights
                </h3>
                <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/20">LIVE</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Mock Insight 1 */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                    <div className="flex items-start gap-3 mb-2">
                        <div className="p-1.5 rounded-lg bg-green-500/10 text-green-500">
                            <TrendingUp className="w-3.5 h-3.5" />
                        </div>
                        <div>
                            <h4 className="text-xs font-semibold text-gray-200">Margin Expansion</h4>
                            <span className="text-[10px] text-gray-500">2 mins ago • Sector: FMCG</span>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">
                        Operating margins for mid-cap FMCG showing 150bps improvement YoY driven by raw material cost cooling.
                    </p>
                </div>

                {/* Mock Insight 2 */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                    <div className="flex items-start gap-3 mb-2">
                        <div className="p-1.5 rounded-lg bg-yellow-500/10 text-yellow-500">
                            <AlertTriangle className="w-3.5 h-3.5" />
                        </div>
                        <div>
                            <h4 className="text-xs font-semibold text-gray-200">Valuation Alert</h4>
                            <span className="text-[10px] text-gray-500">1 hour ago • Sector: Banks</span>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">
                        Gap between Tier-1 and Tier-2 bank P/B multiples has widened to historical highs (2.5x vs 1.1x). Opportunity in quality Tier-2?
                    </p>
                </div>

                {/* Market Summary Data */}
                <div className="mt-6">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">Market Pulse</h4>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                            <div className="flex items-center gap-2">
                                <div className="w-1 h-8 rounded-full bg-green-500" />
                                <span className="text-xs font-medium text-gray-300">NIFTY 50</span>
                            </div>
                            <div className="text-right">
                                <div className="text-xs font-bold text-green-400">+0.85%</div>
                                <div className="text-[10px] text-gray-500">22,450.00</div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                            <div className="flex items-center gap-2">
                                <div className="w-1 h-8 rounded-full bg-red-500" />
                                <span className="text-xs font-medium text-gray-300">USD/INR</span>
                            </div>
                            <div className="text-right">
                                <div className="text-xs font-bold text-red-400">-0.12%</div>
                                <div className="text-[10px] text-gray-500">83.45</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}

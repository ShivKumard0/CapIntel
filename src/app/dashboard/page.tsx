"use client";

import { usePreferenceStore } from "@/lib/preference-store";
import { motion } from "framer-motion";
import { Clock, TrendingUp, Search } from "lucide-react";

export default function DashboardPage() {
    const { role, sectors } = usePreferenceStore();

    return (
        <div className="space-y-8">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white mb-1">
                        Welcome back, Analyst
                    </h1>
                    <p className="text-gray-400 text-sm">
                        {role ? `${role} Workspace` : "General Workspace"} • {sectors.length > 0 ? `Tracking ${sectors.length} Sectors` : "All Sectors"}
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search Ticker (e.g. RELIANCE)..."
                            className="h-10 w-64 md:w-80 bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 text-sm text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all font-mono placeholder:text-gray-600"
                        />
                    </div>
                    <button className="h-10 px-4 bg-white text-black text-sm font-semibold rounded-lg hover:bg-gray-200 transition-colors">
                        New Model
                    </button>
                </div>
            </header>

            {/* Quick Action / Workspace Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Recent Work Card */}
                <div className="col-span-2 p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-gray-400" />
                        Recent Analysis
                    </h3>

                    <div className="space-y-1">
                        <div className="grid grid-cols-12 gap-2 px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-white/5">
                            <div className="col-span-6 md:col-span-5">Company</div>
                            <div className="col-span-3 hidden md:block">Type</div>
                            <div className="col-span-4 md:col-span-3 text-right md:text-left">Last Edited</div>
                            <div className="hidden md:block col-span-1"></div>
                        </div>
                        {/* Mock Item */}
                        <div className="grid grid-cols-12 gap-2 px-4 py-4 hover:bg-white/5 rounded-lg transition-colors cursor-pointer group items-center">
                            <div className="col-span-6 md:col-span-5 font-semibold text-white flex items-center gap-3 overflow-hidden">
                                <div className="min-w-8 w-8 h-8 rounded bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs shrink-0">ITC</div>
                                <span className="truncate">ITC Limited</span>
                            </div>
                            <div className="col-span-3 hidden md:block text-gray-400 text-sm truncate">DCF Valuation</div>
                            <div className="col-span-4 md:col-span-3 text-gray-500 text-sm text-right md:text-left truncate">2 hours ago</div>
                            <div className="hidden md:block col-span-1 flex justify-end">
                                <TrendingUp className="w-4 h-4 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </div>
                        {/* Mock Item 2 */}
                        <div className="grid grid-cols-12 gap-2 px-4 py-4 hover:bg-white/5 rounded-lg transition-colors cursor-pointer group items-center">
                            <div className="col-span-6 md:col-span-5 font-semibold text-white flex items-center gap-3 overflow-hidden">
                                <div className="min-w-8 w-8 h-8 rounded bg-red-500/20 text-red-400 flex items-center justify-center text-xs shrink-0">HDF</div>
                                <span className="truncate">HDFC Bank</span>
                            </div>
                            <div className="col-span-3 hidden md:block text-gray-400 text-sm truncate">Earnings Model</div>
                            <div className="col-span-4 md:col-span-3 text-gray-500 text-sm text-right md:text-left truncate">Yesterday</div>
                            <div className="hidden md:block col-span-1 flex justify-end">
                                <span className="w-2 h-2 rounded-full bg-yellow-500 group-hover:animate-pulse"></span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Watchlist Summary */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-lg font-semibold mb-4 text-white">Watchlist</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-bold text-white">RELIANCE</div>
                                <div className="text-xs text-gray-500">Reliance Industries</div>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-bold text-green-400">+1.2%</div>
                                <div className="text-xs text-gray-500">2,940.00</div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-bold text-white">TCS</div>
                                <div className="text-xs text-gray-500">Tata Consultancy Svcs</div>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-bold text-red-400">-0.4%</div>
                                <div className="text-xs text-gray-500">3,890.00</div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-bold text-white">INFY</div>
                                <div className="text-xs text-gray-500">Infosys Ltd</div>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-bold text-green-400">+0.1%</div>
                                <div className="text-xs text-gray-500">1,450.00</div>
                            </div>
                        </div>
                    </div>
                    <button className="w-full mt-6 py-2 text-sm text-blue-400 font-medium hover:bg-blue-500/10 rounded-lg transition-colors border border-blue-500/20">
                        View Full Watchlist
                    </button>
                </div>
            </div>
        </div>
    );
}

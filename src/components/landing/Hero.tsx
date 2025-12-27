"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp, BarChart3, PieChart, Activity } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-20 overflow-hidden bg-[#0a0a0a]">
            {/* Abstract Financial Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

            <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/20 border border-blue-500/30 text-blue-400 text-xs font-medium uppercase tracking-wider"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Live Market Data Connection Active
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]"
                >
                    The Operating System for <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-sky-400">
                        Modern Finance
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
                >
                    Institutional-grade valuation, modeling, and forecasting. <br className="hidden md:block" />
                    Built for analysts who demand precision, not decoration.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <button className="h-12 px-8 rounded-lg bg-white text-black font-semibold hover:bg-gray-100 transition-all flex items-center gap-2">
                        Start Terminal
                        <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button className="h-12 px-8 rounded-lg border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 transition-all flex items-center gap-2">
                        View Demo Report
                        <BarChart3 className="w-4 h-4" />
                    </button>
                </motion.div>
            </div>

            {/* Hero Visual - Abstract Dashboard Preview */}
            <motion.div
                initial={{ opacity: 0, y: 40, rotateX: 20 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
                className="mt-16 relative w-full max-w-6xl -mb-32 perspective-1000"
            >
                <div className="relative rounded-xl border border-white/10 bg-[#0F172A]/80 backdrop-blur-xl shadow-2xl p-2 md:p-4 transform-style-3d rotate-x-12">
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-purple-500/5 rounded-xl pointer-events-none" />

                    {/* Mock Header */}
                    <div className="flex items-center gap-4 border-b border-white/5 pb-4 mb-4 px-2">
                        <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-500/50" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                            <div className="w-3 h-3 rounded-full bg-green-500/50" />
                        </div>
                        <div className="h-6 w-64 bg-white/5 rounded-md" />
                    </div>

                    {/* Mock Grid Content */}
                    <div className="grid grid-cols-12 gap-4 h-[400px]">
                        {/* Left Panel */}
                        <div className="col-span-3 space-y-3">
                            <div className="h-8 w-full bg-white/5 rounded" />
                            <div className="h-8 w-full bg-white/5 rounded" />
                            <div className="h-8 w-full bg-white/5 rounded" />
                            <div className="h-32 w-full bg-white/5 rounded mt-4" />
                        </div>
                        {/* Center Panel - Charts */}
                        <div className="col-span-6 space-y-4">
                            <div className="h-48 w-full bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded border border-white/5 relative overflow-hidden">
                                {/* Abstract Line Chart */}
                                <svg className="absolute bottom-0 left-0 right-0 h-32 w-full" preserveAspectRatio="none">
                                    <path d="M0 100 Q 50 50 100 80 T 200 40 T 300 60 T 400 20 L 400 128 L 0 128 Z" fill="url(#chart-gradient)" opacity="0.4" />
                                    <path d="M0 100 Q 50 50 100 80 T 200 40 T 300 60 T 400 20" fill="none" stroke="#60A5FA" strokeWidth="2" />
                                    <defs>
                                        <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#60A5FA" />
                                            <stop offset="100%" stopColor="transparent" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="h-32 w-full bg-white/5 rounded" />
                                <div className="h-32 w-full bg-white/5 rounded" />
                            </div>
                        </div>
                        {/* Right Panel */}
                        <div className="col-span-3 space-y-3">
                            <div className="h-full w-full bg-white/5 rounded flex flex-col p-4 gap-2">
                                <div className="h-4 w-1/2 bg-white/10 rounded mb-2" />
                                <div className="h-2 w-full bg-white/10 rounded" />
                                <div className="h-2 w-3/4 bg-white/10 rounded" />
                                <div className="h-2 w-5/6 bg-white/10 rounded" />
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

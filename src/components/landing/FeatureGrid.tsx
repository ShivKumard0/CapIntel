"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    LineChart,
    BarChart4,
    Orbit,
    Layers,
    Cpu,
    FileText
} from "lucide-react";

const features = [
    {
        title: "Real-Time Valuation",
        description: "Live DCF & comparable analysis models linked to market data APIs.",
        icon: LineChart,
        className: "col-span-1 md:col-span-2",
    },
    {
        title: "3-Statement Modeling",
        description: "Fully linked income statement, balance sheet, and cash flow.",
        icon: Layers,
        className: "col-span-1",
    },
    {
        title: "Automated Insights",
        description: "AI-generated commentary on margin shifts and YoY variances.",
        icon: Cpu,
        className: "col-span-1",
    },
    {
        title: "Sector Specific Metrics",
        description: "Specialized KPIs for Banking (NIM, NPA) vs Retail (Same-store sales).",
        icon: Orbit,
        className: "col-span-1 md:col-span-2",
    },
    {
        title: "Variance Analysis",
        description: "Deep-dive budget vs actuals with cost bucket decomposition.",
        icon: BarChart4,
        className: "col-span-1 md:col-span-2",
    },
    {
        title: "Equity Research Reports",
        description: "One-click export to institutional-grade PDF reports.",
        icon: FileText,
        className: "col-span-1",
    },
];

export function FeatureGrid() {
    return (
        <section id="features" className="py-24 bg-[#0a0a0a] relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Built for the <span className="text-blue-500">Buy-Side</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        No filler. No vanity metrics. Just the tools you need to build defensible investment theses.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={cn(
                                "group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors",
                                feature.className
                            )}
                        >
                            <div className="mb-4 inline-flex p-3 rounded-2xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{feature.description}</p>

                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

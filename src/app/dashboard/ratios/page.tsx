"use client";

import { useEffect, useState } from "react";
import { getRatios, RatioCategory } from "@/lib/ratios";
import { RatioCard, TrendChartLarge } from "@/components/dashboard/ratios/RatioComponents";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { Loader2 } from "lucide-react";

export default function RatiosPage() {
    const [data, setData] = useState<RatioCategory[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            // Mock ticker for now
            const res = await getRatios("MOCK");
            setData(res);
            setLoading(false);
        }
        load();
    }, []);

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
        );
    }

    // Flatten metrics for "Key Highlights" if needed, or just show categories
    // Let's create a main overview and then tabs
    const allMetrics = data.flatMap(c => c.metrics);
    const featuredMetrics = allMetrics.slice(0, 3); // Pick first 3 as highlights

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Ratio & Trend Analysis</h2>
                <p className="text-gray-400 text-sm">Profitability, Liquidity, and Solvency Health Check</p>
            </div>

            {/* Key Highlights Row */}
            <section>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Key Signals</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {featuredMetrics.map(m => (
                        <RatioCard key={m.id} metric={m} />
                    ))}
                </div>
            </section>

            {/* Detailed Analysis Tabs */}
            <Tabs defaultValue="profitability" className="w-full">
                <TabsList className="bg-white/5 border border-white/10 p-1">
                    {data.map(cat => (
                        <TabsTrigger key={cat.id} value={cat.id} className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                            {cat.label}
                        </TabsTrigger>
                    ))}
                </TabsList>

                {data.map(cat => (
                    <TabsContent key={cat.id} value={cat.id} className="mt-6 space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Show all cards in this category */}
                            <div className="grid grid-cols-1 gap-4">
                                {cat.metrics.map(m => <RatioCard key={m.id} metric={m} />)}
                            </div>

                            {/* Show large chart for the first metric in category as example */}
                            {cat.metrics.length > 0 && (
                                <TrendChartLarge metric={cat.metrics[0]} />
                            )}
                        </div>
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
}

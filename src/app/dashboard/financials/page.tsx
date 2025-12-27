"use client";

import { useEffect, useState } from "react";
import { getFinancials, FinancialDataResponse } from "@/app/actions/financials";
import { StatementTable } from "@/components/dashboard/financials/StatementTable";
import { Search, Loader2 } from "lucide-react";

export default function FinancialsPage() {
    const [ticker, setTicker] = useState("RELIANCE.NS");
    const [data, setData] = useState<FinancialDataResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchData = async (symbol: string) => {
        setLoading(true);
        setError("");
        try {
            const result = await getFinancials(symbol);
            if (result) {
                setData(result);
            } else {
                setError("Company not found or data unavailable.");
            }
        } catch (e: any) {
            setError(e.message || "Failed to fetch data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData(ticker);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchData(ticker);
    };

    return (
        <div className="space-y-6">
            {/* Header / Controls */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Financial Statements</h2>
                    <p className="text-gray-400 text-sm">Historical 5-Year Statement Analysis</p>
                </div>

                <form onSubmit={handleSearch} className="flex items-center gap-3">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            type="text"
                            value={ticker}
                            onChange={(e) => setTicker(e.target.value)}
                            placeholder="Ticker (e.g. AAPL, RELIANCE.NS)..."
                            className="h-10 w-48 bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all font-mono uppercase placeholder:text-gray-600"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="h-10 px-4 bg-white text-black text-sm font-semibold rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Load Data"}
                    </button>
                </form>
            </header>

            {/* Main Content */}
            <div className="min-h-[400px]">
                {loading ? (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                        <Loader2 className="w-8 h-8 animate-spin mb-4 text-blue-500" />
                        <p>Retrieving 5-year financials from exchange...</p>
                    </div>
                ) : error ? (
                    <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-center">
                        {error}
                        <p className="text-xs mt-2 text-red-500/60">Try 'AAPL' or 'RELIANCE.NS'</p>
                    </div>
                ) : data ? (
                    <div className="space-y-6 animate-in fade-in duration-500">
                        {/* Key Metrics Summary */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Market Cap</div>
                                <div className="text-xl font-bold text-white">{(data.metrics.marketCap / 1e9).toFixed(2)}B <span className="text-xs text-gray-500 font-normal">{data.currency}</span></div>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">P/E Ratio</div>
                                <div className="text-xl font-bold text-blue-400">{data.metrics.peRatio?.toFixed(2) || "-"}x</div>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Revenue Growth</div>
                                <div className="text-xl font-bold text-green-400">{data.metrics.revenueGrowth ? (data.metrics.revenueGrowth * 100).toFixed(1) : "-"}%</div>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Enterprise Value</div>
                                <div className="text-xl font-bold text-white">{(data.metrics.enterpriseValue / 1e9).toFixed(2)}B</div>
                            </div>
                        </div>

                        <StatementTable data={data.financials} currency={data.currency} />
                    </div>
                ) : null}
            </div>
        </div>
    );
}

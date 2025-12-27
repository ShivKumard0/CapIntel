"use client";

import { useEffect, useState } from "react";
import { getLatestNews, NewsItem } from "@/app/actions/news";
import { NewsCard } from "@/components/dashboard/news/NewsCard";
import { Loader2, RefreshCw, Zap } from "lucide-react";

export default function NewsPage() {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'high-impact'>('all');

    const fetchNews = async () => {
        setLoading(true);
        // Fetch a mix of tickers for a "Market Pulse" feel
        // In a real app, this would be the user's watchlist
        const data = await getLatestNews('RELIANCE.NS');
        // const data2 = await getLatestNews('TCS.NS'); // Optional: Merge multiple
        setNews(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchNews();
    }, []);

    const filteredNews = filter === 'high-impact'
        ? news.filter(n => n.sentiment !== 'neutral')
        : news;

    return (
        <div className="h-[calc(100vh-140px)] flex flex-col space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white mb-1 flex items-center gap-2">
                        <Zap className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                        Market Pulse
                    </h2>
                    <p className="text-gray-400 text-sm">Real-time News Wire & Sentiment Analysis</p>
                </div>
                <button
                    onClick={fetchNews}
                    disabled={loading}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                    title="Refresh Feed"
                >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${filter === 'all' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
                >
                    All News
                </button>
                <button
                    onClick={() => setFilter('high-impact')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${filter === 'high-impact' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
                >
                    High Impact Only
                </button>
            </div>

            {/* Feed */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-3 scrollbar-hide">
                {loading ? (
                    <div className="flex h-64 items-center justify-center">
                        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
                    </div>
                ) : filteredNews.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        No news found at this moment.
                    </div>
                ) : (
                    filteredNews.map(item => (
                        <NewsCard key={item.id} item={item} />
                    ))
                )}
            </div>
        </div>
    );
}

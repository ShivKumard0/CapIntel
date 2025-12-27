"use client";

import { NewsItem } from "@/app/actions/news";
import { ExternalLink, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

interface NewsCardProps {
    item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
    const isBullish = item.sentiment === 'bullish';
    const isBearish = item.sentiment === 'bearish';

    return (
        <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all hover:border-blue-500/30"
        >
            <div className="flex justify-between items-start gap-4">
                <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                            {item.publisher}
                        </span>
                        <span className="text-[10px] text-gray-600">•</span>
                        <span className="text-[10px] text-gray-500">
                            {formatDistanceToNow(new Date(item.providerPublishTime * 1000), { addSuffix: true })}
                        </span>

                        {/* Sentiment Pill */}
                        {item.sentiment !== 'neutral' && (
                            <span className={cn(
                                "text-[10px] px-1.5 py-0.5 rounded font-bold uppercase flex items-center gap-1 ml-2",
                                isBullish ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                            )}>
                                {isBullish ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                {item.sentiment}
                            </span>
                        )}
                    </div>

                    <h3 className="text-sm font-medium text-gray-200 group-hover:text-white leading-relaxed">
                        {item.title}
                    </h3>
                </div>

                <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-blue-400 transition-colors opacity-0 group-hover:opacity-100" />
            </div>
        </a>
    );
}

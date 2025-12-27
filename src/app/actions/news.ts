"use server";

import yahooFinance from 'yahoo-finance2';

export interface NewsItem {
    id: string;
    title: string;
    publisher: string;
    link: string;
    providerPublishTime: number; // Unix timestamp
    type: string;
    sentiment: 'bullish' | 'bearish' | 'neutral';
    score: number; // -1 to 1
}

// Simple keyword-based sentiment dictionary
const BULLISH_TERMS = ['surge', 'jump', 'rise', 'gain', 'profit', 'growth', 'beat', 'buying', 'upgrade', 'bull', 'record'];
const BEARISH_TERMS = ['drop', 'fall', 'plunge', 'loss', 'miss', 'decline', 'down', 'sell', 'downgrade', 'bear', 'crash', 'warn'];

function analyzeSentiment(text: string): { sentiment: 'bullish' | 'bearish' | 'neutral', score: number } {
    const lower = text.toLowerCase();
    let score = 0;

    BULLISH_TERMS.forEach(term => { if (lower.includes(term)) score += 1; });
    BEARISH_TERMS.forEach(term => { if (lower.includes(term)) score -= 1; });

    if (score > 0) return { sentiment: 'bullish', score: Math.min(score, 3) };
    if (score < 0) return { sentiment: 'bearish', score: Math.max(score, -3) };
    return { sentiment: 'neutral', score: 0 };
}

export async function getLatestNews(ticker: string = 'RELIANCE.NS'): Promise<NewsItem[]> {
    try {
        // Suppress notices if possible, or just ignore standard log output
        // yahooFinance.suppressNotices(['yahooSurvey']); 

        const result = await yahooFinance.search(ticker, { newsCount: 15 });

        if (!result.news || result.news.length === 0) {
            return [];
        }

        // Map and Analyze
        const processedNews: NewsItem[] = result.news.map((item: any) => {
            const { sentiment, score } = analyzeSentiment(item.title);
            return {
                id: item.uuid || Math.random().toString(),
                title: item.title,
                publisher: item.publisher,
                link: item.link,
                providerPublishTime: item.providerPublishTime,
                type: item.type,
                sentiment,
                score
            };
        });

        return processedNews;
    } catch (error) {
        console.error("News API Error:", error);
        return [];
    }
}

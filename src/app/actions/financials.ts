"use server";

import yahooFinance from 'yahoo-finance2';
import { FinancialStatement, CompanyKeyMetrics } from '@/lib/types';

export interface FinancialDataResponse {
    financials: FinancialStatement[];
    metrics: CompanyKeyMetrics;
    currency: string;
}

export async function getFinancials(ticker: string): Promise<FinancialDataResponse | null> {
    try {
        // suppressNotices might be deprecated or causing issues in this env
        // yahooFinance.suppressNotices(['yahooSurvey']);

        const queryOptions = {
            modules: [
                'financialData',
                'incomeStatementHistory',
                'balanceSheetHistory',
                'cashflowStatementHistory',
                'defaultKeyStatistics',
                'summaryDetail'
            ]
        };

        // Yahoo Finance usage fix: in some envs, default export is the class
        const yf = new (yahooFinance as any)();

        // Yahoo Finance TS types are sometimes loose, so we use 'any' for the raw result to avoid strict type roadblocks
        const result: any = await yf.quoteSummary(ticker, queryOptions);

        if (!result) return null;

        const incomeHistory = result.incomeStatementHistory || [];
        const balanceSheetHistory = result.balanceSheetHistory || [];
        const cashflowHistory = result.cashflowStatementHistory || [];

        // Map and Merge into a single standardized array
        // We assume the arrays are sorted by date (usually newest first). 
        // We'll map based on index or date matching if needed, but usually they align.

        const financials: FinancialStatement[] = incomeHistory.map((inc: any, index: number) => {
            const bs = balanceSheetHistory.find((b: any) => b.endDate.getTime() === inc.endDate.getTime()) || {};
            const cf = cashflowHistory.find((c: any) => c.endDate.getTime() === inc.endDate.getTime()) || {};

            return {
                date: inc.endDate.toISOString().split('T')[0],
                revenue: inc.totalRevenue || 0,
                costOfRevenue: inc.costOfRevenue || 0,
                grossProfit: inc.grossProfit || 0,
                operatingExpenses: inc.totalOperatingExpenses || 0,
                ebitda: inc.ebit || 0 + (inc.depreciation || 0), // Approx
                ebit: inc.ebit || 0,
                netIncome: inc.netIncome || 0,

                totalAssets: bs.totalAssets || 0,
                totalLiabilities: bs.totalLiab || 0,
                totalEquity: bs.totalStockholderEquity || 0,

                operatingCashFlow: cf.totalCashFromOperatingActivities || 0,
                investingCashFlow: cf.totalCashflowsFromInvestingActivities || 0,
                financingCashFlow: cf.totalCashFromFinancingActivities || 0,
                freeCashFlow: (cf.totalCashFromOperatingActivities || 0) + (cf.capitalExpenditures || 0),
            };
        }).sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime()); // Sort Ascending (Oldest -> Newest)

        const metrics: CompanyKeyMetrics = {
            marketCap: result.summaryDetail?.marketCap || 0,
            peRatio: result.summaryDetail?.trailingPE || 0,
            pbRatio: result.defaultKeyStatistics?.priceToBook || 0,
            enterpriseValue: result.defaultKeyStatistics?.enterpriseValue || 0,
            revenueGrowth: result.financialData?.revenueGrowth || 0,
        };

        return {
            financials,
            metrics,
            currency: result.financialData?.financialCurrency || 'USD'
        };

    } catch (error: any) {
        console.error("Failed to fetch financials:", error);
        throw new Error(error.message || "Unknown error fetching financials");
    }
}

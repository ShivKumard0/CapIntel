export interface FinancialStatement {
    date: string;
    revenue: number;
    costOfRevenue: number;
    grossProfit: number;
    operatingExpenses: number;
    ebitda: number;
    ebit: number;
    netIncome: number;
    totalAssets: number;
    totalLiabilities: number;
    totalEquity: number;
    operatingCashFlow: number;
    investingCashFlow: number;
    financingCashFlow: number;
    freeCashFlow: number;
}

export interface CompanyKeyMetrics {
    marketCap: number;
    peRatio: number;
    pbRatio: number;
    enterpriseValue: number;
    revenueGrowth: number;
}

export interface DCFModel {
    ticker: string;
    currentPrice: number;
    freeCashFlows: number[]; // Next 5 years input
    terminalGrowthRate: number; // %
    wacc: number; // %
    sharesOutstanding: number; // Millions
    netDebt: number; // Millions
}

export interface SensitivityScenario {
    wacc: number;
    growth: number;
    value: number;
}

export interface ComparableCompany {
    ticker: string;
    name: string;
    pe: number;
    evEbitda: number;
    pb: number;
    price: number;
}

// Mock Data Service
export const MOCK_DCF: DCFModel = {
    ticker: "MOCK",
    currentPrice: 2450.00,
    freeCashFlows: [15000, 16500, 18200, 20500, 23000], // e.g. Crore
    terminalGrowthRate: 4.0,
    wacc: 11.5,
    sharesOutstanding: 1200, // Crore shares
    netDebt: 45000 // Crore
};

export const MOCK_COMPS: ComparableCompany[] = [
    { ticker: "HUL", name: "Hindustan Unilever", pe: 55.2, evEbitda: 38.4, pb: 12.1, price: 2500 },
    { ticker: "ITC", name: "ITC Limited", pe: 28.5, evEbitda: 22.1, pb: 6.8, price: 445 },
    { ticker: "NESTLEIND", name: "Nestle India", pe: 75.4, evEbitda: 52.1, pb: 22.5, price: 24500 },
    { ticker: "BRITANNIA", name: "Britannia Ind", pe: 48.2, evEbitda: 35.6, pb: 18.2, price: 4800 },
];

export async function getValuationData(ticker: string) {
    await new Promise(r => setTimeout(r, 600)); // Simulate delay
    return { dcf: MOCK_DCF, comps: MOCK_COMPS };
}

export type TrendDirection = 'up' | 'down' | 'stable';

export interface RatioMetric {
    id: string;
    label: string;
    value: number;
    unit: string; // '%', 'x', 'ratio'
    yoyChange: number;
    trend: TrendDirection;
    history: { year: string; value: number }[];
    description: string;
}

export interface RatioCategory {
    id: string;
    label: string;
    metrics: RatioMetric[];
}

export const MOCK_RATIOS: RatioCategory[] = [
    {
        id: 'profitability',
        label: 'Profitability',
        metrics: [
            {
                id: 'roe',
                label: 'Return on Equity (ROE)',
                value: 18.5,
                unit: '%',
                yoyChange: 2.1,
                trend: 'up',
                history: [
                    { year: '2020', value: 14.2 },
                    { year: '2021', value: 15.5 },
                    { year: '2022', value: 16.4 },
                    { year: '2023', value: 18.5 },
                    { year: '2024', value: 19.2 },
                ],
                description: "Measures the profitability of a business in relation to the equity."
            },
            {
                id: 'net_margin',
                label: 'Net Profit Margin',
                value: 12.4,
                unit: '%',
                yoyChange: -0.5,
                trend: 'down',
                history: [
                    { year: '2020', value: 11.5 },
                    { year: '2021', value: 12.8 },
                    { year: '2022', value: 12.9 },
                    { year: '2023', value: 12.4 },
                    { year: '2024', value: 12.1 },
                ],
                description: "Percentage of revenue remaining after all expenses."
            }
        ]
    },
    {
        id: 'liquidity',
        label: 'Liquidity',
        metrics: [
            {
                id: 'current_ratio',
                label: 'Current Ratio',
                value: 1.8,
                unit: 'x',
                yoyChange: 0.2,
                trend: 'up',
                history: [
                    { year: '2020', value: 1.4 },
                    { year: '2021', value: 1.5 },
                    { year: '2022', value: 1.6 },
                    { year: '2023', value: 1.8 },
                    { year: '2024', value: 1.9 },
                ],
                description: "Ability to pay short-term obligations with short-term assets."
            }
        ]
    },
    {
        id: 'solvency',
        label: 'Solvency',
        metrics: [
            {
                id: 'debt_equity',
                label: 'Debt to Equity',
                value: 0.45,
                unit: 'x',
                yoyChange: -0.1,
                trend: 'up', // 'up' here means good (decreasing debt)
                history: [
                    { year: '2020', value: 0.8 },
                    { year: '2021', value: 0.65 },
                    { year: '2022', value: 0.55 },
                    { year: '2023', value: 0.45 },
                    { year: '2024', value: 0.4 },
                ],
                description: "Proportion of equity and debt used to finance assets."
            }
        ]
    }
];

export async function getRatios(ticker: string): Promise<RatioCategory[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return MOCK_RATIOS;
}

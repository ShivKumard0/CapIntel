export interface BudgetLineItem {
    id: string;
    category: string;
    name: string;
    budgeted: number; // Planned spend
    actual: number;   // Real spend
    currency: string;
}

export interface BudgetSummary {
    totalBudget: number;
    totalActual: number;
    utilization: number; // %
    status: 'Under Budget' | 'Over Budget' | 'On Track';
}

export const MOCK_BUDGET: BudgetLineItem[] = [
    // Marketing
    { id: 'mkt-1', category: 'Marketing', name: 'Digital Ads', budgeted: 500000, actual: 450000, currency: 'USD' },
    { id: 'mkt-2', category: 'Marketing', name: 'Events & Conferences', budgeted: 200000, actual: 230000, currency: 'USD' }, // Over
    { id: 'mkt-3', category: 'Marketing', name: 'Content Production', budgeted: 150000, actual: 120000, currency: 'USD' },

    // Operations
    { id: 'ops-1', category: 'Operations', name: 'Software Licenses', budgeted: 100000, actual: 95000, currency: 'USD' },
    { id: 'ops-2', category: 'Operations', name: 'Office Supplies', budgeted: 50000, actual: 48000, currency: 'USD' },
    { id: 'ops-3', category: 'Operations', name: 'Travel & T&E', budgeted: 120000, actual: 145000, currency: 'USD' }, // Over

    // R&D
    { id: 'rnd-1', category: 'R&D', name: 'Cloud Infrastructure', budgeted: 800000, actual: 820000, currency: 'USD' }, // Slight Over
    { id: 'rnd-2', category: 'R&D', name: 'External Consultants', budgeted: 300000, actual: 150000, currency: 'USD' },
];

export async function getBudgetItems(): Promise<BudgetLineItem[]> {
    await new Promise(r => setTimeout(r, 600));
    return MOCK_BUDGET;
}

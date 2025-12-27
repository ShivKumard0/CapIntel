export interface ReportItem {
    id: string;
    title: string;
    type: 'Equity Research' | 'Credit Memo' | 'Valuation Model';
    ticker: string;
    date: string;
    size: string;
}

export const MOCK_REPORTS: ReportItem[] = [
    { id: '1', title: 'Reliance Industries - Initiate Coverage', type: 'Equity Research', ticker: 'RELIANCE', date: '2024-12-24', size: '2.4 MB' },
    { id: '2', title: 'HUL - Q4 Earnings Update', type: 'Equity Research', ticker: 'HUL', date: '2024-11-15', size: '1.1 MB' },
    { id: '3', title: 'ITC Limited - Credit Assessment', type: 'Credit Memo', ticker: 'ITC', date: '2024-10-01', size: '3.8 MB' },
    { id: '4', title: 'Nestle India - DCF Model Base Case', type: 'Valuation Model', ticker: 'NESTLEIND', date: '2024-09-20', size: '0.9 MB' },
];

import yahooFinance from 'yahoo-finance2';

async function testFinancials() {
    try {
        const symbol = 'RELIANCE.NS'; // Using an Indian ticker as context suggests (NIFTY mentioned earlier)
        console.log(`Fetching financials for ${symbol}...`);

        const queryOptions = { modules: ['financialData', 'incomeStatementHistory', 'balanceSheetHistory', 'cashflowStatementHistory', 'defaultKeyStatistics'] };
        const result = await yahooFinance.quoteSummary(symbol, queryOptions);

        console.log("--- Income Statement History (Last 4-5 years) ---");
        const income = result.incomeStatementHistory;
        if (income && income.length > 0) {
            console.table(income.map(y => ({
                date: y.endDate,
                revenue: y.totalRevenue,
                netIncome: y.netIncome,
                ebit: y.ebit
            })));
        } else {
            console.log("No income history found.");
        }

        console.log("\n--- Real Time Price ---");
        const quote = await yahooFinance.quote(symbol);
        console.log(`Current Price: ${quote.regularMarketPrice} ${quote.currency}`);

    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

testFinancials();

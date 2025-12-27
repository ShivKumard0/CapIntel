const yahooFinance = require('yahoo-finance2').default;

async function testNews() {
    try {
        console.log("Fetching news for Reliance...");
        const result = await yahooFinance.search('RELIANCE.NS', { newsCount: 5 });

        if (result.news && result.news.length > 0) {
            console.log("Success! Found news items:");
            console.log(JSON.stringify(result.news[0], null, 2));
        } else {
            console.log("No news found in search result.");
        }
    } catch (error) {
        console.error("API Error:", error.message);
    }
}

testNews();

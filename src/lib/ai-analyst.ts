export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

const MOCK_RESPONSES: Record<string, string> = {
    "default": "I'm analyzing the latest market data. Could you specify which ticker or metric you're interested in? (e.g., 'Analyze Reliance' or 'Explain ROE')",
    "valuation": "Based on the DCF model, the intrinsic value is approximately ₹172.11, which suggests the stock is currently overvalued compared to the market price of ₹2450. The key driver is the high WACC of 11.5%.",
    "roe": "The Return on Equity (ROE) has improved to 18.5% in FY24, up from 16.4% in FY22. This indicates better capital efficiency and higher net margins.",
    "debt": "The company has reduced its debt-to-equity ratio to 0.45x, signaling a stronger balance sheet and reduced solvency risk.",
    "reliance": "Reliance Industries shows strong growth in its Retail and Digital segments. However, O2C margins remain under pressure due to global volatility. Recommended action: HOLD.",
    "summary": "Key Highlights:\n1. Revenue up 12% YoY.\n2. Margins expanded by 150bps.\n3. Valuation remains stretched at 28x P/E."
};

export async function sendMessage(query: string): Promise<ChatMessage> {
    // Simulate network delay
    await new Promise(r => setTimeout(r, 1200));

    const lowerQuery = query.toLowerCase();
    let content = MOCK_RESPONSES["default"];

    if (lowerQuery.includes("valuation") || lowerQuery.includes("worth") || lowerQuery.includes("price")) {
        content = MOCK_RESPONSES["valuation"];
    } else if (lowerQuery.includes("roe") || lowerQuery.includes("return")) {
        content = MOCK_RESPONSES["roe"];
    } else if (lowerQuery.includes("debt") || lowerQuery.includes("leverage")) {
        content = MOCK_RESPONSES["debt"];
    } else if (lowerQuery.includes("reliance") || lowerQuery.includes("ril")) {
        content = MOCK_RESPONSES["reliance"];
    } else if (lowerQuery.includes("summary") || lowerQuery.includes("overview")) {
        content = MOCK_RESPONSES["summary"];
    }

    return {
        id: Date.now().toString(),
        role: 'assistant',
        content,
        timestamp: new Date()
    };
}

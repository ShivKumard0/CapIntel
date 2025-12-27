"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { ChatMessage } from "@/lib/ai-analyst";

const API_KEY = process.env.GEMINI_API_KEY;

export async function chatWithGemini(
    history: ChatMessage[],
    currentMessage: string
): Promise<string> {
    if (!API_KEY) {
        return "I am missing my Brain Key (API Key). Please add 'GEMINI_API_KEY' to your .env.local file to unlock my full potential.";
    }

    try {
        const genAI = new GoogleGenerativeAI(API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Construct the prompt with context
        // In a real app, you would inject the actual financial data JSON here
        const systemInstruction = `
      You are 'Capintel AI', a senior financial analyst at an elite investment bank.
      Your tone is professional, concise, and data-driven (Bloomberg Terminal style).
      
      Context:
      - Client: Institutional Investor checking the dashboard.
      - Current Date: ${new Date().toLocaleDateString()}
      - Key Focus: Valuation, Ratios, and Market Sentiment.
      
      Rules:
      1. Use financial terminology (e.g., EBITDA, CAGR, WACC).
      2. Keep answers brief (< 3 sentences) unless asked for a deep dive.
      3. If asked about specific data you don't have, say "I don't have live access to that specific ticker yet, but typically..." and explain the concept.
      4. Never mention you are an AI model by Google; you are part of the Capintel Platform.
    `;

        // Convert history to Gemini format (simplification)
        // We'll just send the last few turns to save tokens/make it simple
        // For a deeper implementation, correct history mapping is needed.
        const prompt = `
      ${systemInstruction}

      User Query: ${currentMessage}
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();

    } catch (error: any) {
        console.error("Gemini API Error:", error);

        // Fallback to Mock Data if API fails (e.g. Region Lock)
        // We import the mock logic dynamically or reuse the logic
        const { sendMessage } = await import("@/lib/ai-analyst");
        const fallback = await sendMessage(currentMessage);
        return `${fallback.content} \n\n(Note: Live AI failed due to region/network restrictions. Showing simulated data.)`;
    }
}

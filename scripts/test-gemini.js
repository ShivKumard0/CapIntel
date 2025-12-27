const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

async function testGemini() {
    const API_KEY = process.env.GEMINI_API_KEY; // .trim();

    if (!API_KEY) {
        console.error("No API Key found.");
        return;
    }

    // Clean the key just in case
    const cleanKey = API_KEY.replace(/["';]/g, '').trim();

    console.log(`Key Found: ${cleanKey.substring(0, 5)}...${cleanKey.substring(cleanKey.length - 4)} (Length: ${cleanKey.length})`);

    try {
        const genAI = new GoogleGenerativeAI(cleanKey);
        // Try the original model first
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        console.log("Testing gemini-pro...");
        const prompt = "Hello";
        const result = await model.generateContent(prompt);
        console.log("Success (gemini-pro):", result.response.text());
    } catch (error) {
        console.error("Failed (gemini-pro):", error.message || error);
        if (error.response) console.error("Response:", error.response);
    }
}

testGemini();

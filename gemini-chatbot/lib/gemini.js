import { GoogleGenerativeAI } from "@google/generative-ai";

export async function sendMessageToGemini(message) {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    console.log("API Key check:", apiKey ? "Key exists" : "Key missing");
    console.log("API Key length:", apiKey?.length);

    if (!apiKey || apiKey === "your_api_key_here") {
        throw new Error("Please add your Gemini API key to .env.local");
    }

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ 
            model: "gemini-pro"
        });
        const result = await model.generateContent(message);
        const response = result.response;
        const text = response.text();
        return text;
    } catch (error) {
        console.error("Gemini API Error:", error);
        console.error("Error details:", error.message);
        
        // Try to provide helpful error message
        if (error.message.includes("404") || error.message.includes("not found")) {
            throw new Error("Model not available. Please check your API key has access to Gemini models.");
        }
        throw error;
    }
}

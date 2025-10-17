
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd show a user-friendly message or disable AI features.
  console.warn("API_KEY environment variable not found. AI features will not work.");
}

// Initialize only if API_KEY is available
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export async function enhanceTextWithAI(prompt: string, context: string): Promise<string> {
  if (!ai) {
    return "AI service is not available. Please configure your API key.";
  }

  if (!context.trim()) {
    return "";
  }
  
  const fullPrompt = `${prompt}\n\nHere is the text to improve:\n\n---\n${context}\n---`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: fullPrompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Error generating text. Please check your API key and try again.";
  }
}

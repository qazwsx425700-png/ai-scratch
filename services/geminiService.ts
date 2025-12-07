import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function callGeminiAPI(prompt: string, isJsonMode = false): Promise<string | null> {
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key is missing.");
    return null;
  }

  const delays = [1000, 2000, 4000];

  for (let i = 0; i <= delays.length; i++) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: isJsonMode ? { responseMimeType: "application/json" } : {}
      });

      if (!response.text) throw new Error("No content generated");

      return response.text;
    } catch (error) {
      if (i === delays.length) {
        console.error("Gemini API Failed after retries:", error);
        return null;
      }
      await new Promise(resolve => setTimeout(resolve, delays[i]));
    }
  }
  return null;
}
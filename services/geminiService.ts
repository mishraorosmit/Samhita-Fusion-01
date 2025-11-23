import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Initialize only if key exists to avoid crash on load, handle gracefully in calls
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const standardizeTerm = async (term: string, system: string) => {
  if (!ai) return null;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Map the medical term "${term}" from the "${system}" system to a WHO Traditional Medicine (TM) code or ICD-11 code if applicable. If no direct code exists, provide the closest standardized English medical term.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            standardizedTerm: { type: Type.STRING },
            code: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            explanation: { type: Type.STRING }
          }
        }
      }
    });
    
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini standardization failed:", error);
    return null;
  }
};

export const getResearchInsights = async (casesContext: string) => {
  if (!ai) return "AI service unavailable. Please check API Key.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze these simplified patient cases for integrative patterns: ${casesContext}. 
      Highlight any potential synergies between Allopathy and Traditional systems or emerging trends.
      Keep it brief (under 100 words).`
    });
    return response.text;
  } catch (error) {
    console.error("Gemini insights failed:", error);
    return "Could not generate insights at this time.";
  }
};

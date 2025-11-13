
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { KNOWLEDGE_BASE_KEYWORDS } from './knowledgeService';

// This is a placeholder for the API key.
// In a real production environment, this should be handled securely and not hardcoded.
// The prompt guidelines state to use process.env.API_KEY.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("API_KEY is not set. Gemini service will not function.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getKeywordFromUserInput = async (userInput: string): Promise<string | null> => {
    if (!API_KEY) {
        // Fallback for when API key is not available
        const lowerInput = userInput.toLowerCase();
        const foundKeyword = KNOWLEDGE_BASE_KEYWORDS.find(kw => lowerInput.includes(kw));
        return foundKeyword || null;
    }

    try {
        const prompt = `From the user's description of a physical sensation, identify the single most relevant body part or symptom.
        Return only ONE lowercase keyword from the following list: ${KNOWLEDGE_BASE_KEYWORDS.join(', ')}.
        If no keyword is a clear match, return "unknown".

        User input: "${userInput}"

        Keyword:`;
        
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        const keyword = response.text.trim().toLowerCase();
        
        if (KNOWLEDGE_BASE_KEYWORDS.includes(keyword)) {
            return keyword;
        }
        return null;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        // Fallback to simple keyword matching on API error
        const lowerInput = userInput.toLowerCase();
        const foundKeyword = KNOWLEDGE_BASE_KEYWORDS.find(kw => lowerInput.includes(kw));
        return foundKeyword || null;
    }
};

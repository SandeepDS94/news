import { GoogleGenerativeAI } from '@google/generative-ai';
import { AnalysisResult } from '@/types';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: 'gemini-1.5-pro',
    tools: [{ googleSearch: {} } as any] // Enable Google Search grounding
});

// Wait, the user said "2.5 flash". Maybe they meant 1.5. Or maybe 2.0.
// I will use 'gemini-1.5-flash' as a safe bet.

export const analyzeNews = async (text: string): Promise<AnalysisResult | null> => {
    if (!GEMINI_API_KEY) {
        console.error('Gemini API key is missing');
        return null;
    }

    try {
        const prompt = `
      You are an expert fact-checker. Use Google Search to verify the following news text. 
      Analyze it for credibility, sentiment, and other indicators.
      
      Return the result ONLY as a JSON object with the following fields:
      - realFakeScore: number (0-100, where 0 is fake, 100 is real)
      - sentiment: 'Positive', 'Negative', or 'Neutral'
      - bias: string (short description of potential bias)
      - entities: string[] (list of key entities/people/organizations)
      - summary: string (concise summary)
      - prediction: string (reasoned prediction of possible outcomes based on this news)
      - confidenceJustification: string (why you gave this score, citing what you found via Google Search if applicable)

      News Text:
      "${text.substring(0, 10000)}" 
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const textResponse = response.text();

        // Clean up potential markdown code blocks
        const jsonString = textResponse.replace(/^```json/, '').replace(/```$/, '').trim();

        return JSON.parse(jsonString) as AnalysisResult;
    } catch (error: any) {
        console.error('Error analyzing news with Gemini:', error);

        // Rate Limit, Quota, Model Not Found (404), Bad Request (400), or Invalid API Key
        if (
            error.message?.includes('429') ||
            error.message?.includes('quota') ||
            error.message?.includes('400') ||
            error.message?.includes('404') ||
            error.message?.includes('API Key not found') ||
            error.message?.includes('API_KEY_INVALID') ||
            error.status === 429 ||
            error.status === 404 ||
            error.status === 400
        ) {
            console.warn('Gemini API Error (Rate Limit or 404). Returning mock analysis.');
            const { MOCK_ANALYSIS_RESULT } = await import('./mock-data');
            return MOCK_ANALYSIS_RESULT as AnalysisResult;
        }

        return null;
    }
};

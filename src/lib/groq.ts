
import Groq from 'groq-sdk';
import { AnalysisResult } from '@/types';

// Use environment variable
const GROQ_API_KEY = process.env.GROQ_API_KEY;

const groq = new Groq({
    apiKey: GROQ_API_KEY,
    dangerouslyAllowBrowser: true // Allowing browser usage for this demo; usually should be server-side
});

export const analyzeNews = async (text: string): Promise<AnalysisResult | null> => {
    if (!GROQ_API_KEY) {
        console.error('Groq API key is missing');
        return null;
    }

    try {
        const prompt = `
      Analyze the following news text for credibility, sentiment, and other indicators.
      
      Return the result ONLY as a VALID JSON object with the following fields:
      - realFakeScore: number (0-100, where 0 is fake, 100 is real)
      - sentiment: 'Positive', 'Negative', or 'Neutral'
      - bias: string (short description of potential bias)
      - entities: string[] (list of key entities/people/organizations)
      - summary: string (concise summary)
      - prediction: string (reasoned prediction of possible outcomes based on this news)
      - confidenceJustification: string (why you gave this score)

      News Text:
      "${text.substring(0, 8000)}" 
    `;

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: 'You are an expert news analyst and fact-checker. Always return valid JSON only.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.1, // Low temperature for consistent formatting
            max_tokens: 1024, // Ensure enough tokens for JSON
            response_format: { type: 'json_object' } // Force JSON mode
        });

        const content = chatCompletion.choices[0]?.message?.content;

        if (!content) return null;

        return JSON.parse(content) as AnalysisResult;

    } catch (error) {
        console.error('Error analyzing news with Groq:', error);
        return null;
    }
};

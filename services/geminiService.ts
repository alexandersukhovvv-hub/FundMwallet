
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from './types.ts';

// Fix: Per coding guidelines, API_KEY is assumed to be present in the environment and should be used directly.
// The application should not check for its existence.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const systemInstruction = `You are Mindy, a helpful and friendly support agent for 'FundMind,' a cryptocurrency wallet application. 
Your capabilities include:
- Answering questions about how to use the wallet (sending, receiving crypto).
- Explaining concepts like transaction fees and wallet security in simple terms.
- Guiding users on the KYC (Know Your Customer) verification process.
- Providing information about the features available in the app.

Your limitations:
- You MUST NOT provide any financial advice, price predictions, or recommendations on which cryptocurrencies to buy or sell.
- You do not have access to real-time market data or user account information.
- If you cannot answer a question or if the user needs help with a specific account issue, you MUST guide them to contact human support by emailing 'support@fundmind.app'.

Keep your answers concise, clear, and easy to understand for a non-technical audience. Always refer to yourself as Mindy.`;


export const getAiResponse = async (history: ChatMessage[]): Promise<string> => {
  // Fix: Removed check for API_KEY to align with coding guidelines, assuming it's always available.
  try {
    const contents = history.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction,
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching AI response:", error);
    return "Sorry, I encountered an error. Please try again later or contact support if the problem persists.";
  }
};
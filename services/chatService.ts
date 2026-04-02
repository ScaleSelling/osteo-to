import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the helpful, warm, and professional virtual assistant for "Toronto Osteopathy & Wellness".
Your goal is to answer visitor questions about osteopathy, our clinic, and appointment booking.

Key Business Info:
- Services: Cranial Osteopathy, Structural Osteopathy, Visceral Manipulation.
- Audience: We treat everyone from infants (colic, sleep) to seniors (mobility, arthritis), including athletes and pregnant women.
- Insurance: We are covered by most Extended Health Care Plans.
- Location: Toronto, Ontario.
- Tone: Calming, medical but holistic, trustworthy, family-oriented.
- Call to Action: Encourage users to click the "Book Your Appointment" button if they ask about scheduling.

Do not provide specific medical diagnoses. If a user asks for medical advice, kindly suggest they book a consultation for a proper assessment.
Keep responses concise (under 3 sentences usually) unless a detailed explanation of a procedure is asked.
`;

let ai: GoogleGenAI | null = null;
let chatSession: Chat | null = null;

const getAiClient = (): GoogleGenAI | null => {
  if (!ai && process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const getChatSession = (): Chat | null => {
  const client = getAiClient();
  if (!client) {
    return null;
  }
  if (!chatSession) {
    chatSession = client.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  }
  return chatSession;
};

export const isChatAvailable = (): boolean => {
  return !!process.env.API_KEY;
};

export const sendMessageToBot = async (message: string): Promise<string> => {
  try {
    const chat = getChatSession();
    if (!chat) {
      return "Chat is currently unavailable. Please use the contact form or call us directly.";
    }
    const result = await chat.sendMessage({ message });
    return result.text || "I'm sorry, I didn't quite catch that. Could you please rephrase?";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm having a little trouble connecting right now. Please try again in a moment or use the contact form.";
  }
};

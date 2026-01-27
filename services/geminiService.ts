import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION, CHAT_INSTRUCTION } from "../constants";
import { DecisionResponse, ChatMessage } from "../types";

const decisionSchema = {
  type: Type.OBJECT,
  properties: {
    debate: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          persona: { type: Type.STRING, enum: ["logic", "emotion"] },
          argument: { type: Type.STRING }
        },
        required: ["persona", "argument"]
      },
      description: "A sequence of turns in the internal debate."
    },
    verdict: {
      type: Type.STRING,
      description: "The final synthesized decision."
    },
  },
  required: ["debate", "verdict"],
};

export const getDecision = async (userQuery: string, history: ChatMessage[] = []): Promise<DecisionResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const contents = history.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.role === 'user' ? msg.content || "" : JSON.stringify(msg.decisionData || msg.content) }]
  }));

  contents.push({ role: 'user', parts: [{ text: userQuery }] });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview", 
      contents: contents as any,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: decisionSchema,
        temperature: 0.9,
      },
    });

    let text = response.text;
    if (!text) throw new Error("No response from AI");

    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1) {
      text = text.substring(firstBrace, lastBrace + 1);
    }

    return JSON.parse(text) as DecisionResponse;

  } catch (error) {
    console.error("Gemini Decision Error:", error);
    throw error;
  }
};

export const getChatResponse = async (userQuery: string, history: ChatMessage[] = []): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const contents = history.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.role === 'user' ? msg.content || "" : JSON.stringify(msg.decisionData || msg.content) }]
  }));

  contents.push({ role: 'user', parts: [{ text: userQuery }] });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview", 
      contents: contents as any,
      config: {
        systemInstruction: CHAT_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return text;

  } catch (error) {
    console.error("Gemini Chat Error:", error);
    throw error;
  }
};

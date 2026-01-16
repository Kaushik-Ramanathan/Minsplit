import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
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

  // Create a new GoogleGenAI instance right before making an API call to ensure it uses the latest configuration.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Map history to Gemini format if we want to maintain context
  const contents = history.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.role === 'user' ? msg.content || "" : JSON.stringify(msg.decisionData) }]
  }));

  // Add current query
  contents.push({ role: 'user', parts: [{ text: userQuery }] });

  try {
    const response = await ai.models.generateContent({
      // Use 'gemini-3-pro-preview' for complex reasoning tasks like persona-based debates.
      model: "gemini-3-pro-preview", 
      contents: contents as any,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: decisionSchema,
        temperature: 0.9,
      },
    });

    // Directly access the .text property of the GenerateContentResponse object.
    let text = response.text;
    if (!text) throw new Error("No response from AI");

    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1) {
      text = text.substring(firstBrace, lastBrace + 1);
    }

    const parsed = JSON.parse(text) as DecisionResponse;
    return parsed;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
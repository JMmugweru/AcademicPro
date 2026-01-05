import { GoogleGenAI, Type } from "@google/genai";
import { AIAdvice } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getAIProjectAdvice = async (
  topic: string,
  level: string
): Promise<AIAdvice> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Evaluate the following academic project:
    Topic: ${topic}
    Intended Level: ${level}
    
    Provide an analysis of complexity and recommend the best service tier (undergrad, masters, or phd).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendedTierId: { type: Type.STRING },
          strategy: { type: Type.STRING },
          complexityRating: { type: Type.NUMBER },
          estimatedHours: { type: Type.STRING },
        },
        required: [
          "recommendedTierId",
          "strategy",
          "complexityRating",
          "estimatedHours",
        ],
      },
    },
  });

  if (!response.text) {
    throw new Error("AI response text is empty");
  }

  return JSON.parse(response.text) as AIAdvice;
};


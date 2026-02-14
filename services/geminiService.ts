
import { GoogleGenAI, Type } from "@google/genai";
import { QuestSolution } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeQuestProblem = async (
  problem: string, 
  location: string, 
  imageB64?: string
): Promise<QuestSolution & { groundingSources?: any[] }> => {
  const modelId = "gemini-2.5-flash";

  const textPart = {
    text: `
      You are RakyatQuest AI, a helpful Malaysian community assistant.
      User Location: ${location}
      Problem: "${problem}"
      
      ${imageB64 ? "An image of the problem has been provided for visual analysis." : ""}

      Provide a gamified solution including:
      1. A catchy Quest Title.
      2. A short summary of the mission.
      3. 3-5 Actionable steps (mention specific Malaysian apps/agencies like MyJPJ, SISPAA, DBKL, etc.).
      4. 2-3 Relevant local agencies/hubs with realistic distance (km) and rating.
      5. Estimated cost/time savings in RM.
      6. XP Reward (100-1000).
      7. Impact Score (1-10).

      Use Google Search to ensure agencies and procedures are up-to-date for ${location}, Malaysia in 2024/2025.
      Return ONLY raw JSON.
    `
  };

  const contents: any = { parts: [textPart] };
  if (imageB64) {
    contents.parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: imageB64.split(',')[1] || imageB64
      }
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            xpReward: { type: Type.NUMBER },
            estimatedSavings: { type: Type.STRING },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
                required: ["title", "description"]
              }
            },
            agencies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  type: { type: Type.STRING },
                  description: { type: Type.STRING },
                  distance: { type: Type.STRING },
                  rating: { type: Type.STRING },
                }
              }
            },
            impactScore: { type: Type.NUMBER },
          },
          required: ["title", "summary", "steps", "xpReward"]
        },
        tools: [{ googleSearch: {} }]
      }
    });

    const result = JSON.parse(response.text || "{}");
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    return {
      ...result,
      steps: (result.steps || []).map((s: any) => ({ ...s, isCompleted: false })),
      agencies: result.agencies || [],
      groundingSources: groundingChunks
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      title: "Mission: Community Resilience",
      summary: "We couldn't reach the AI mainframe, but here is a general guide.",
      xpReward: 100,
      estimatedSavings: "RM 50.00",
      steps: [
        { title: "Assess the Situation", description: "Take photos and document details.", isCompleted: false },
        { title: "Contact Local Authorities", description: "Use the SISPAA portal or local council hotline.", isCompleted: false }
      ],
      agencies: [{ name: "Local Council", type: "Government", description: "District Office", distance: "5.0 km", rating: "4.0" }],
      impactScore: 5
    };
  }
};

import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini client
// Note: In a real deployment, ensure process.env.API_KEY is handled securely.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateHolidayBlessing = async (): Promise<string> => {
  try {
    const prompt = `
      You are a kind and mystical Secret Santa helper. 
      Write a short, poetic, and personalized 3-sentence holiday blessing for a woman with the following traits:
      - She is Bengali and values culture.
      - She loves travel, especially beaches (ocean, waves, peace).
      - She loves food.
      - She is deeply spiritual, devoted, and values loyalty.
      - She is elegant and into ethnic fashion.

      The tone should be warm, respectful, and slightly magical. 
      Do not mention "Secret Santa" explicitly, just focus on the blessing for the coming year.
      Focus on themes of inner light, the vastness of the ocean, and the joy of flavors.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "May your year be filled with light, laughter, and endless horizons.";
  } catch (error) {
    console.error("Error generating blessing:", error);
    return "May the coming year bring you peace as deep as the ocean and joy as bright as gold.";
  }
};
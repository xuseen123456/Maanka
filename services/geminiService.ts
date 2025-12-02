import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  /**
   * Generates a professional job description based on title and keywords.
   */
  generateJobDescription: async (title: string, skills: string, company: string): Promise<string> => {
    try {
      const prompt = `
        Create a professional job description for a "${title}" position at "${company}".
        Key skills/requirements: ${skills}.
        
        Keep it concise (under 200 words), engaging, and well-structured with bullet points for requirements.
        Do not include markdown formatting like **bold** or headers, just plain text with standard bullet points (•).
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      return response.text || "Unable to generate description at this time.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Error generating content. Please check your connection or API key.";
    }
  }
};
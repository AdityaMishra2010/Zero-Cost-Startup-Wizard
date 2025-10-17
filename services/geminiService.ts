
import { GoogleGenAI, Type } from "@google/genai";
import { FormData, Idea } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ideaSchema = {
  type: Type.OBJECT,
  properties: {
    name: {
      type: Type.STRING,
      description: "A catchy and relevant name for the website or online business."
    },
    description: {
      type: Type.STRING,
      description: "A compelling one-paragraph description of the website idea, explaining its purpose and target audience."
    },
    monetization: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 3-5 specific strategies to make money from this website, focusing on methods with zero upfront cost (e.g., affiliate marketing, ad revenue, digital product presales)."
    },
    freeTools: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of essential free tools and platforms to build and launch this website (e.g., 'GitHub Pages for hosting', 'Canva for design', 'Substack for newsletters')."
    },
    firstSteps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of the first 3-4 actionable steps someone should take to start this business today."
    },
  },
  required: ["name", "description", "monetization", "freeTools", "firstSteps"]
};

export const generateWebsiteIdeas = async (formData: FormData): Promise<Idea[]> => {
  const { skills, interests, timeCommitment } = formData;

  const prompt = `
    You are an expert startup advisor specializing in bootstrapping businesses with zero initial investment. A user wants to build a profitable website. Based on their unique profile, generate 3 distinct and creative website ideas.

    **User Profile:**
    - **Skills:** ${skills}
    - **Interests/Passions:** ${interests}
    - **Weekly Time Commitment:** ${timeCommitment}

    For each idea, provide a detailed, actionable blueprint. The ideas must be achievable with no money down, leveraging free tools and platforms. Focus on business models like content creation, niche communities, specialized services, or digital products that don't require upfront costs. Avoid ideas that require physical inventory, significant ad spend, or paid software to start.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: ideaSchema,
          description: "A list of exactly 3 profitable website ideas."
        },
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    const ideas = JSON.parse(jsonText) as Idea[];
    
    if (!Array.isArray(ideas) || ideas.length === 0) {
        throw new Error("AI did not return any ideas. Please try again with a more detailed input.");
    }
    
    return ideas;

  } catch (error) {
    console.error("Error generating ideas from Gemini API:", error);
    throw new Error("Failed to generate ideas. The AI model might be busy or your request could not be processed. Please try refining your inputs.");
  }
};

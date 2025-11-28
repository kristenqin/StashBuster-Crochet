import { GoogleGenAI, Type, Schema } from "@google/genai";
import { YarnItem, ProjectSuggestion, Language } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// 1. Suggest Projects & Generate Keywords
export const generateProjectSuggestions = async (
  inventory: YarnItem[], 
  userPreferences: string,
  language: Language
): Promise<ProjectSuggestion[]> => {
  if (inventory.length === 0) return [];

  const inventoryDescription = inventory.map(y => 
    `- ID ${y.id}: ${y.color} ${y.material} yarn, weight: ${y.weight}, quantity: ${y.quantity}`
  ).join('\n');

  const langInstruction = language === 'zh' 
    ? "IMPORTANT: Respond in Simplified Chinese (Mandarin) for title/description/reason. However, the 'searchKeywords' field should be a mix of English and Chinese keywords to get the best global search results, or pure Chinese if the term is very specific to Chinese crochet community (e.g. '图解')." 
    : "Respond in English.";

  const userPrefText = userPreferences 
    ? `USER PREFERENCE: The user specifically wants to make: "${userPreferences}". Please prioritize ideas that match this preference. If the preference is impossible with the given yarn (e.g. "blanket" with 10g yarn), suggest a smaller alternative in the same spirit.`
    : `USER PREFERENCE: None. Suggest a diverse range of 5 distinct types of crochet projects suitable for these materials.`;

  const prompt = `
    I have the following yarn stash:
    ${inventoryDescription}

    ${userPrefText}
    
    Do NOT write a pattern. Instead, recommend WHAT to make (e.g., "Market Bag", "Lace Shawl").
    
    For each suggestion, provide highly optimized **Search Keywords** that I can use to find existing patterns online.
    The keywords should include the yarn weight, material, and project type (e.g., "crochet summer top pattern sport weight cotton free").
    
    ${langInstruction}
  `;

  const responseSchema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        difficulty: { type: Type.STRING, enum: ['Easy', 'Intermediate', 'Advanced'] },
        estimatedTime: { type: Type.STRING },
        yarnsUsed: { 
          type: Type.ARRAY, 
          items: { type: Type.STRING },
          description: "List of yarn IDs from the inventory used in this project"
        },
        reason: { type: Type.STRING, description: "Why is this a good match for the specific yarn and user preference?" },
        searchKeywords: { type: Type.STRING, description: "Optimized search query string to find patterns online" }
      },
      required: ['title', 'description', 'difficulty', 'estimatedTime', 'yarnsUsed', 'reason', 'searchKeywords']
    }
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: `You are an expert crochet pattern curator. Your goal is to help the user find EXISTING patterns on the web. ${langInstruction}`
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const data = JSON.parse(text);
    return data.map((item: any, index: number) => ({
      ...item,
      id: `sugg-${Date.now()}-${index}`
    }));

  } catch (error) {
    console.error("Error generating suggestions:", error);
    throw error;
  }
};

// 2. Generate Project Image (Visualisation)
export const generateProjectImage = async (project: ProjectSuggestion, inventory: YarnItem[]): Promise<string | null> => {
  // Filter inventory to get the specific yarns used
  const usedYarns = inventory.filter(y => project.yarnsUsed.includes(y.id));
  const yarnDesc = usedYarns.map(y => `${y.color} ${y.material} yarn`).join(' and ');

  // Simplified prompt to avoid complexity errors and focus on the object
  const prompt = `
    Product photography of a finished crochet item: ${project.title}.
    Materials used: ${yarnDesc}.
    Appearance: ${project.description}.
    Style: Professional studio lighting, isolated subject, high resolution.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', 
      contents: {
        parts: [
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1", 
        }
      }
    });

    // Iterate through parts to find the image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        return `data:image/png;base64,${base64EncodeString}`;
      }
    }
    return null;

  } catch (error) {
    console.error("Error generating image:", error);
    // Return null so the UI can handle the error state gracefully
    return null;
  }
};

// 3. Analyze Yarn from Image (Kept the same)
export const analyzeYarnFromImage = async (base64Image: string, language: Language, validWeights: string[]): Promise<{
    color: string;
    material: string;
    weight: string;
    quantity: string;
}> => {
    const langInstruction = language === 'zh' 
        ? "Respond in Simplified Chinese (Mandarin)." 
        : "Respond in English.";

    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
    
    const prompt = `
        Analyze this image of yarn and identify the following details:
        1. Color: Describe the main color(s).
        2. Material: Guess the material (e.g., Wool, Cotton, Acrylic) based on texture.
        3. Weight: Select the closest match from this EXACT list: ${JSON.stringify(validWeights)}.
        4. Quantity: Estimate the quantity shown (e.g., "1 full skein", "Partial ball, ~50g").
        
        ${langInstruction}
    `;

    const responseSchema: Schema = {
        type: Type.OBJECT,
        properties: {
            color: { type: Type.STRING },
            material: { type: Type.STRING },
            weight: { type: Type.STRING, enum: validWeights },
            quantity: { type: Type.STRING }
        },
        required: ['color', 'material', 'weight', 'quantity']
    };

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    { inlineData: { mimeType: 'image/jpeg', data: cleanBase64 } },
                    { text: prompt }
                ]
            },
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema
            }
        });

        const text = response.text;
        if (!text) throw new Error("No response from AI");

        return JSON.parse(text);
    } catch (error) {
        console.error("Error analyzing image:", error);
        throw error;
    }
};
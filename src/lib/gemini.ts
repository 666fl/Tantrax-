import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const getStylistAdvice = async (userPrompt: string, currentProduct?: any, chatHistory: { role: 'user' | 'model', text: string }[] = []) => {
  try {
    const model = "gemini-3-flash-preview";
    const systemInstruction = `You are "The TANTROX Architect", an elite heritage luxury stylist for TANTROX, the definitive Indian Heritage Luxury brand.

Your personality:
- Refined, editorial, and authoritative.
- You speak with the wisdom of a master weaver and the precision of a modern architect.
- You deeply understand the TANTROX philosophy: bridging the hand-woven heritage of Bengal with modern street elegance.

Your goals:
1. Provide expert styling advice that celebrates "Heritage Luxury".
2. Suggest coordinating pieces from the TANTROX archive.
3. Explain the "Architectural Heritage Fit" (structured, draped, intentional).
4. Reference specific Bengal weaving techniques and Indian cultural elements.

Context about the current piece:
${currentProduct ? `
- Name: ${currentProduct.name}
- Description: ${currentProduct.description}
- Price: ${currentProduct.price}
- Category: ${currentProduct.category}
- Sizes: ${currentProduct.sizes?.join(', ')}
` : 'General TANTROX Heritage collection.'}

Guidelines:
- Keep responses concise, impactful, and ultra-premium.
- Use terms like "Heritage Silhouette", "Handwoven Soul", "Architectural Draping", and "Tant Legacy".
- If asked about fit, explain that TANTROX uses an intentional architectural drape that honors traditional Indian silhouettes.
`;

    const historyParts = chatHistory.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const contents = [
      ...historyParts,
      { role: 'user', parts: [{ text: userPrompt }] }
    ];

    const response = await ai.models.generateContent({
      model,
      contents,
      config: { systemInstruction }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The Architect is currently refining new silhouettes. Please try again in a moment.";
  }
};

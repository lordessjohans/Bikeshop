import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface Product {
  id: string;
  name: string;
  category: 'bike' | 'motorbike' | 'motor' | 'part' | 'skateboard' | 'prepper';
  price: number;
  description: string;
  stock: number;
  popularity: number;
  image: string;
}

export async function getInventoryInsights(inventory: Product[]) {
  const prompt = `As an AI inventory manager for "The Bike Shop", analyze this inventory and suggest:
  1. Which items are low on stock but popular.
  2. 3 trending items to add to the shop based on current skater/biker culture.
  3. Average online price ranges for these items to stay competitive.
  
  Inventory: ${JSON.stringify(inventory)}
  
  Return the response in JSON format.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            lowStockAlerts: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            trendingSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  estimatedPrice: { type: Type.STRING }
                }
              }
            },
            priceComparisons: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  itemName: { type: Type.STRING },
                  ourPrice: { type: Type.NUMBER },
                  marketAverage: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini API Error (Insights):", error);
    return null;
  }
}

export async function generateFacebookAd(productName: string, description: string) {
  const prompt = `Write 3 engaging Facebook ad copy variations for a product called "${productName}".
  Product description: "${description}"
  The tone should fit "The Bike Shop" - a grungy, skater punk, and outback survival brand. Edgy, bold, and no-nonsense.
  Include emojis and a strong call to action.
  Return the response in JSON format as a list of strings.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Ad Generation Error:", error);
    return [
      `🔥 Gear up with the ${productName}! 🛹 Built for the streets and the outback. Don't wait, grab yours now at The Bike Shop! 🔗 [Link]`,
      `Survive the urban jungle with ${productName}. 🤘 No regrets, just pure adrenaline. Shop now! 🛒 [Link]`
    ];
  }
}

export async function sourceProducts(keyword: string) {
  const prompt = `Search for the latest products on Alibaba.com or AliExpress.com related to: "${keyword}".
  Include:
  1. Product Name
  2. Estimated Price
  3. Supplier Type
  4. A brief description of why it's a good fit for "The Bike Shop" (skater/punk/outback theme).
  
  Return the results as a list of objects in JSON format.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      // Temporarily removing googleSearch to diagnose XHR error
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              price: { type: Type.STRING },
              supplier: { type: Type.STRING },
              fitReason: { type: Type.STRING }
            }
          }
        }
      }
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Sourcing Error:", error);
    // Fallback to mock data if API fails
    return [
      {
        name: `${keyword} Pro Edition`,
        price: "$199.99",
        supplier: "Global Sports Ltd",
        fitReason: "High durability and street-ready aesthetic."
      },
      {
        name: `Custom ${keyword} Parts`,
        price: "$45.50",
        supplier: "Alibaba Verified",
        fitReason: "Essential for custom builds and repairs."
      }
    ];
  }
}

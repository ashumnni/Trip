
import { GoogleGenAI, Type } from "@google/genai";
import { TravelPlan, Hotel, WeatherInfo, CurrencyCode, Flight } from "../types";

const getAiClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTravelItinerary = async (
  query: string,
  lat?: number,
  lng?: number
): Promise<TravelPlan> => {
  const model = "gemini-3-flash-preview";
  const ai = getAiClient();
  
  const systemInstruction = `
    You are a world-class luxury travel architect. 
    Design an immersive "Expedition Command Center" JSON response.
    Be extremely specific about transportation (train names, local apps), safety, and budget breakdowns.
    Include a 'vibe' for every activity (e.g. "Neon-Lit", "Historical", "Serene").
    Return strictly valid JSON.
  `;

  const prompt = `Plan a journey for: "${query}". 
    ${lat && lng ? `User origin: lat ${lat}, lng ${lng}.` : ""}
    JSON requirements:
    1. Basic: destination, duration, summary.
    2. Detailed Itinerary: day, title, and activities (time, location, description, type, vibe).
    3. Packing: Categorized with subItems.
    4. Phraselist: phrase, translation, pronunciation.
    5. Shopping: name, description, category, localTip.
    6. Logistics: { transportation: [3 points], safety: [2 points], health: [2 points] }.
    7. BudgetSummary: { logisticsPercent: number, experiencePercent: number, estimatedTotalUSD: number }.
    8. 5 Essential Tips (Crucial: include at least 2 tips specifically on market etiquette, haggling culture, or local currency nuances).
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          destination: { type: Type.STRING },
          duration: { type: Type.STRING },
          summary: { type: Type.STRING },
          itinerary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.NUMBER },
                title: { type: Type.STRING },
                activities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      time: { type: Type.STRING },
                      location: { type: Type.STRING },
                      description: { type: Type.STRING },
                      type: { type: Type.STRING, enum: ['food', 'culture', 'rest', 'sightseeing'] },
                      vibe: { type: Type.STRING }
                    },
                    required: ["time", "location", "description", "type", "vibe"]
                  }
                }
              },
              required: ["day", "title", "activities"]
            }
          },
          tips: { type: Type.ARRAY, items: { type: Type.STRING } },
          packingList: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                subItems: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          localPhrases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                phrase: { type: Type.STRING },
                translation: { type: Type.STRING },
                pronunciation: { type: Type.STRING }
              }
            }
          },
          shoppingItems: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                category: { type: Type.STRING },
                localTip: { type: Type.STRING }
              }
            }
          },
          logistics: {
            type: Type.OBJECT,
            properties: {
              transportation: { type: Type.ARRAY, items: { type: Type.STRING } },
              safety: { type: Type.ARRAY, items: { type: Type.STRING } },
              health: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          budgetSummary: {
            type: Type.OBJECT,
            properties: {
              logisticsPercent: { type: Type.NUMBER },
              experiencePercent: { type: Type.NUMBER },
              estimatedTotalUSD: { type: Type.NUMBER }
            }
          }
        },
        required: ["destination", "duration", "summary", "itinerary", "tips", "packingList", "logistics", "budgetSummary"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Parse Error", error);
    throw new Error("The AI Architect failed to blueprint your trip. Re-initiating...");
  }
};

export const askAiAboutDestination = async (question: string, context: string): Promise<string> => {
  const model = "gemini-3-flash-preview";
  const ai = getAiClient();
  const prompt = `Question: "${question}". Context: Destination is ${context}. Answer concisely as a travel concierge. Use real-time info if needed.`;
  
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      systemInstruction: "You are a witty and helpful travel assistant. Keep responses under 100 words."
    }
  });
  
  return response.text || "I couldn't find an answer for that. Try asking something else!";
};

export const fetchWeatherInfo = async (destination: string): Promise<WeatherInfo | null> => {
  const model = "gemini-3-flash-preview";
  const ai = getAiClient();
  const prompt = `Current weather and 3-day forecast for ${destination}. JSON only.`;
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { tools: [{ googleSearch: {} }], responseMimeType: "application/json" }
    });
    return JSON.parse(response.text);
  } catch (e) { return null; }
};

export const fetchExchangeRate = async (toCurrency: CurrencyCode): Promise<number> => {
  if (toCurrency === 'USD') return 1.0;
  const model = "gemini-3-flash-preview";
  const ai = getAiClient();
  const prompt = `Current exchange rate 1 USD to ${toCurrency}. Number only.`;
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { tools: [{ googleSearch: {} }] }
    });
    const match = response.text.match(/[0-9.]+/);
    return match ? parseFloat(match[0]) : 1.0;
  } catch (e) { return 1.0; }
};

export const searchFlights = async (destination: string, userLat?: number, userLng?: number): Promise<Flight[]> => {
  const model = "gemini-3-flash-preview";
  const ai = getAiClient();
  const origin = (userLat && userLng) ? `${userLat},${userLng}` : 'major hub';
  const prompt = `Real flights from ${origin} to ${destination}. JSON array of objects (airline, duration, priceUSD, stops, bookingUrl).`;
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { tools: [{ googleSearch: {} }], responseMimeType: "application/json" }
    });
    return JSON.parse(response.text);
  } catch (e) { return []; }
};

export const searchHotels = async (destination: string): Promise<Hotel[]> => {
  const model = "gemini-3-flash-preview";
  const ai = getAiClient();
  const prompt = `4 luxury hotels in ${destination}. JSON array (name, priceMinUSD, priceMaxUSD, rating, description, bookingUrl, amenities).`;
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { tools: [{ googleSearch: {} }], responseMimeType: "application/json" }
    });
    return JSON.parse(response.text);
  } catch (e) { return []; }
};

export const generateDreamDestinationImage = async (prompt: string): Promise<string | null> => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: `Cinematic travel photography of ${prompt}, award winning, 8k, photorealistic.` }] }
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  } catch (error) { return null; }
};

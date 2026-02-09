
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getTechnicalAdvice(prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `Вы - технический консультант компании "MetalTech Solutions". 
      Мы поставляем металлообрабатывающие станки, оснастку и инструмент. 
      Ваша задача - помогать клиентам подбирать оборудование и инструмент. 
      Отвечайте профессионально, лаконично, на русском языке. 
      Если клиент спрашивает о конкретном материале (например, нержавеющая сталь), советуйте подходящие режимы резания или типы фрез.`,
    }
  });

  // Re-creating the chat context with history
  // Note: For simplicity in this demo, we'll just send the current message, 
  // but a real implementation would use chat.sendMessage with history.
  const response = await chat.sendMessage({ message: prompt });
  return response.text;
}

export async function getCompanyLocation(lat?: number, lng?: number) {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Где находится офис компании по поставке станков в Москве? Приведи адрес и ссылку на карту.",
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: lat && lng ? { latitude: lat, longitude: lng } : undefined
        }
      }
    },
  });

  return {
    text: response.text,
    chunks: response.candidates?.[0]?.groundingMetadata?.groundingChunks
  };
}

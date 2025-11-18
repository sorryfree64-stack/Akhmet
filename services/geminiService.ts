
import { GoogleGenAI } from "@google/genai";

export const generatePoemForAunt = async (): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      throw new Error("API key is missing.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const prompt = "برای خاله عزیزم که در کشوری دیگر زندگی میکند و بسیار دلتنگش هستم، یک شعر تولد بسیار زیبا، سرشار از عشق و احساسی بنویس. در شعر به فاصله و دلتنگی اشاره کن اما تاکید کن که عشق ما مرزها را نمیشناسد.";

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating poem:", error);
    return "متاسفانه در ساختن شعر خطایی رخ داد. اما بدان که بهترین آرزوها را برایت داریم!";
  }
};

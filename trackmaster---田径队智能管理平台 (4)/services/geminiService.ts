
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeTraining(content: string, feeling: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `作为一名专业的田径教练，请针对以下运动员的训练打卡内容提供简短、激励性且专业的点评。
      
      训练内容：${content}
      身体状态：${feeling}
      
      请在3行以内回复，指出可能的优化方向或鼓励话语。`,
    });
    return response.text || "AI 助教暂时无法生成建议。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 助教正在休息，请稍后再试。";
  }
}

import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY for Gemini is not set in environment variables. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateReportWithAI = async (inspectionData: Record<string, string>): Promise<string> => {
  if (!API_KEY) {
    return "AI service is unavailable. Please write the report manually.";
  }

  try {
     const detailsString = Object.entries(inspectionData)
        .map(([key, value]) => `${key}: ${value || '(không có dữ liệu)'}`)
        .join('\n');

    const prompt = `Dựa trên danh sách kiểm tra và dữ liệu đã điền sau đây, hãy viết một báo cáo hoàn thành ngắn gọn bằng tiếng Việt.
      
Dữ liệu đã điền:
---
${detailsString}
---

Báo cáo mẫu (nếu không có sự cố):
"Tất cả các hạng mục đã được kiểm tra theo quy trình. Các thông số ghi nhận đầy đủ. Hệ thống hoạt động ổn định, không ghi nhận sự cố nào."

Hãy tạo một báo cáo tóm tắt chuyên nghiệp dựa trên dữ liệu trên. Chỉ trả về nội dung báo cáo.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return `Lỗi khi tạo báo cáo bằng AI. Vui lòng viết báo cáo thủ công. Lỗi: ${error instanceof Error ? error.message : String(error)}`;
  }
};
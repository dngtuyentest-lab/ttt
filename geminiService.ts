
import { GoogleGenAI } from "@google/genai";
import { WritingState } from "./types";

export const generateParagraph = async (data: WritingState): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const gradeInstruction = data.grade === '3' 
    ? 'Học sinh lớp 3: Ngôn ngữ đơn giản, gần gũi, tập trung vào kể và tả cơ bản.' 
    : 'Học sinh lớp 4: Ngôn ngữ sinh động hơn, giàu tính từ và động từ, bắt buộc sử dụng nghệ thuật nhân hóa và so sánh.';

  const prompt = `
    Bạn là giáo viên dạy văn tiểu học xuất sắc.
    Hãy viết một đoạn văn miêu tả đồ vật cho học sinh LỚP ${data.grade} dựa trên:
    - Đối tượng: ${data.objectType} (Tên gọi: ${data.objectName})
    - Hình dáng: ${data.appearance}
    - Màu sắc: ${data.color}
    - Cấu tạo: ${data.structure}
    - Cách sử dụng: ${data.usage}
    - Tình cảm: ${data.feeling}

    Yêu cầu nghiêm ngặt:
    1. Trình độ: ${gradeInstruction}
    2. Độ dài: Chính xác từ ${data.sentenceCount} đến ${data.sentenceCount + 1} câu.
    3. Nội dung: Kết nối các thông tin trên thành một mạch văn logic, có mở đầu, miêu tả chi tiết và kết thúc giàu cảm xúc.
    4. Không thêm bất kỳ lời dẫn hay ghi chú nào khác, chỉ trả về đoạn văn.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.75,
      }
    });

    return response.text || "Cô chưa nghĩ ra đoạn văn này, em thử lại nhé!";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Không thể kết nối với cô giáo AI. Em kiểm tra lại mạng nhé!");
  }
};

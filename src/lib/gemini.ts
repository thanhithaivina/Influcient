import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeInfluencerCareer(influencerName: string, field: string) {
  const prompt = `Bạn là một chuyên gia giáo dục trải nghiệm hướng nghiệp xuất sắc. 
Một học sinh THPT đang bị ảnh hưởng và muốn chọn nghề theo Influencer/KOL tên là "${influencerName}" hoạt động trong lĩnh vực "${field}".

Hãy phân tích đa chiều để giúp học sinh này có cái nhìn thực tế (Reality Check) thay vì chỉ nhìn vào bề nổi hào nhoáng trên mạng xã hội.
Trình bày bằng tiếng Việt, sử dụng Markdown, chia thành các phần rõ ràng:

1. **Bề nổi vs. Thực tế (Reality Check):** 
   - Những gì học sinh thường thấy trên mạng (hào quang, thu nhập, tự do...).
   - Những góc khuất, áp lực, khó khăn thực sự của nghề này mà ít ai kể (thời gian làm việc, áp lực dư luận, rủi ro đào thải, chi phí đầu tư...).

2. **Năng lực cốt lõi (Core Competencies):**
   - Để tồn tại và thành công như "${influencerName}" trong lĩnh vực "${field}", cần những kỹ năng cứng và kỹ năng mềm nào? (Ví dụ: kỷ luật thép, khả năng sáng tạo liên tục, chịu áp lực tâm lý...).

3. **Bài test độ phù hợp (Self-Reflection):**
   - Đưa ra 3-4 câu hỏi tự vấn sâu sắc để học sinh tự hỏi xem mình có thực sự hợp với nghề này không, hay chỉ đang thích "ánh hào quang" của nó.

4. **Lời khuyên từ chuyên gia (Expert Advice):**
   - Lời khuyên chân thành, định hướng hành động tiếp theo cho học sinh (ví dụ: nên thử nghiệm quy mô nhỏ trước, tập trung học kỹ năng nền tảng nào...).

Giọng văn: Thấu hiểu, đồng cảm với Gen Z, nhưng cực kỳ thực tế, khách quan và mang tính giáo dục cao. Không phán xét.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    throw new Error("Không thể phân tích lúc này. Vui lòng thử lại sau.");
  }
}

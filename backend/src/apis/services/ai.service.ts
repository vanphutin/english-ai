import { callMistral } from '~/config/gemini_old'

export const generateContent = async (level: string, contentType: string) => {
  let prompt: string

  if (level === 'beginner') {
    prompt = `
    Hãy tạo một đoạn văn bản tiếng Việt đơn giản từ 1-2 câu, về chủ đề '${contentType}'.
    - Phù hợp cho người mới học tiếng Anh, dùng từ vựng cơ bản.
    - Cấu trúc câu rõ ràng, dễ dịch sang tiếng Anh.
    - Chỉ trả về đoạn văn bằng **tiếng Việt**, không giải thích hay thêm thông tin.
    `
  } else if (level === 'medium') {
    prompt = `
    Hãy tạo một đoạn văn ngắn 5-10 câu về chủ đề '${contentType}'.
    - Mỗi câu 10-15 từ, sử dụng idioms hoặc từ vựng trung cấp.
    - Câu có ngữ pháp tự nhiên, dễ hiểu nhưng có độ thử thách vừa phải.
    - Chỉ trả về đoạn văn bằng **tiếng Việt**, không giải thích hay tóm tắt.
    `
  } else {
    prompt = `
    Hãy tạo một đoạn văn dài 10-20 câu về chủ đề '${contentType}'.
    - Mỗi câu 15-20 từ, nội dung sâu, sử dụng từ chuyên ngành và ngữ cảnh phong phú.
    - Câu phức tạp nhưng vẫn logic, giúp nâng cao trình độ đọc hiểu.
    - Chỉ trả về đoạn văn bằng **tiếng Việt**, không giải thích hay tóm tắt.
    `
  }

  console.log('[callMistral] Sending prompt:', prompt)
  const result = await callMistral(prompt)
  console.log('[callMistral] AI returned:', result)

  return result.trim()
}

// user có thể chọn các lession từ vựng đã học để ai render ra các đoạn văn
// chuyển văn bảng thành auddio (đưa vào ai so sánh kết quả)
// định dạng bài tập theo format toeic full 7part
export const evaluateTranslation = async (original: string, userTranslation: string) => {
  const prompt = `
Original Vietnamese: "${original}"
User's English translation: "${userTranslation}"

Task (in Vietnamese):
1. Đánh giá độ chính xác của bản dịch (score 0-100).
2. Tập trung phân tích **ngữ pháp và từ loại** từng từ, cụm từ trong bản dịch.
3. Chỉ ra các lỗi ngữ pháp, lỗi từ loại (verb, noun, adjective...) kèm gợi ý sửa.
4. Cung cấp phiên bản tiếng Anh chuẩn nhất.
5. Giải thích các lỗi chính ngắn gọn trong 1-2 câu.

Output bằng **JSON**, các trường phải như sau:
{
  "score": number,
  "grammar_and_pos_corrections": string, 
  "perfect_version": string,
  "mistakes_explanation": string,
  "structure_grammar": string
}

**Tất cả phần giải thích và corrections phải bằng tiếng Việt**, phần perfect_version vẫn là tiếng Anh.
Đảm bảo JSON hợp lệ, không có ký tự đặc biệt gây lỗi.
`

  const rawResponse = await callMistral(prompt)
  console.log('[callMistral] AI returned:', rawResponse)

  try {
    // Loại bỏ các dấu ```json và ``` nếu có
    const cleaned = rawResponse.replace(/```json|```/g, '').trim()

    const parsed = JSON.parse(cleaned)

    // Nếu score là string, convert sang number
    parsed.score = Number(parsed.score)

    return parsed
  } catch (error) {
    console.error('Failed to parse AI response:', error, 'Cleaned response:', rawResponse)
    return {
      error: 'Invalid AI response format',
      rawResponse
    }
  }
}

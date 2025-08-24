import { Response } from 'express'
import { StreamUtils } from '../utils/stream.utils'
import { callMistralStream } from '~/config/gemini'
import { VocabularyModel } from '../models/vocabulary.model'
import { getVocabularyByIds } from '../models/ai.model'

export class StreamService {
  // Helper function to clean JSON response from markdown
  private static cleanJsonResponse(response: string): string {
    // Remove markdown code blocks
    let cleaned = response.replace(/```json\s*/g, '').replace(/```\s*/g, '')

    // Remove any leading/trailing whitespace
    cleaned = cleaned.trim()

    // Find the first { and last } to extract JSON object
    const firstBrace = cleaned.indexOf('{')
    const lastBrace = cleaned.lastIndexOf('}')

    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      return cleaned.substring(firstBrace, lastBrace + 1)
    }

    return cleaned
  }

  static async generateContentStream(
    level: string,
    contentType: string,
    vocabularyIds: number[],
    res: Response
  ): Promise<void> {
    let prompt: string

    // Lấy danh sách vocab
    const vocabList = await getVocabularyByIds(vocabularyIds)
    const wordEnList = vocabList.map((v) => v.word_en).join(', ')

    if (level === 'beginner') {
      prompt = `
BẮT BUỘC: TẤT CẢ ĐẦU RA PHẢI BẰNG TIẾNG VIỆT. KHÔNG SỬ DỤNG BẤT KỲ TỪ TIẾNG ANH NÀO.

VAI TRÒ: Bạn là giáo viên dạy tiếng Việt cho người nước ngoài.

NHIỆM VỤ: Viết một đoạn văn TIẾNG VIỆT đơn giản (0-8 câu) về chủ đề **${contentType}**.

YÊU CẦU:
1. TIÊU ĐỀ: Đặt tiêu đề trong dấu ** ở đầu đoạn văn
2. NGÔN NGỮ: 100% TIẾNG VIỆT - không từ tiếng Anh, không giải thích
3. ĐỘ KHÓ: Sử dụng ngữ pháp cơ bản (TOEIC 250-450)
   - Câu khẳng định, phủ định, nghi vấn đơn giản
   - Từ nối cơ bản: và, nhưng, hoặc, vì
4. TỪ VỰNG: Từ cơ bản, dễ hiểu cho người mới học
5. VĂN PHONG: Tự nhiên, gần gũi, đúng ngữ cảnh
6. KIÊNG KỊ: Không đề cập chính trị, tôn giáo, không ký tự đặc biệt
`
    } else if (level === 'medium') {
      prompt = `
BẮT BUỘC: TẤT CẢ ĐẦU RA PHẢI BẰNG TIẾNG VIỆT. KHÔNG SỬ DỤNG BẤT KỲ TỪ TIẾNG ANH NÀO.

VAI TRÒ: Bạn là giáo viên dạy tiếng Việt trình độ trung cấp.

NHIỆM VỤ: Viết đoạn văn TIẾNG VIỆT (6-8 câu) về '${contentType}'.

YÊU CẦU:
1. TIÊU ĐỀ: Đặt tiêu đề trong dấu ** ở đầu đoạn văn
2. NGÔN NGỮ: 100% TIẾNG VIỆT - không từ tiếng Anh, không giải thích
3. ĐỘ KHÓ: Ngữ pháp trung cấp (TOEIC 450-750)
   - Câu điều kiện loại 1, câu bị động đơn giản
   - Mệnh đề quan hệ, so sánh hơn/nhất
   - Từ nối: tuy nhiên, do đó, bởi vì, mặc dù
4. TỪ VỰNG: Trung cấp, có thể dùng thành ngữ thông dụng
5. VĂN PHONG: Mạch lạc, đa dạng cấu trúc câu
6. KIÊNG KỊ: Không ký tự đặc biệt, không từ tiếng Anh
`
    } else {
      prompt = `
BẮT BUỘC: TẤT CẢ ĐẦU RA PHẢI BẰNG TIẾNG VIỆT. KHÔNG SỬ DỤNG BẤT KỲ TỪ TIẾNG ANH NÀO.

VAI TRÒ: Bạn là giáo viên dạy tiếng Việt trình độ nâng cao.

NHIỆM VỤ: Viết đoạn văn TIẾNG VIỆT (8-12 câu) về '${contentType}'.

YÊU CẦU:
1. TIÊU ĐỀ: Đặt tiêu đề trong dấu ** ở đầu đoạn văn
2. NGÔN NGỮ: 100% TIẾNG VIỆT - không từ tiếng Anh, không giải thích
3. ĐỘ KHÓ: Ngữ pháp nâng cao (TOEIC 750-990)
   - Câu điều kiện loại 2, 3; câu bị động phức tạp
   - Mệnh đề danh từ, đảo ngữ, cấu trúc nhấn mạnh
4. TỪ VỰNG: Chuyên sâu, thành ngữ, tục ngữ phù hợp
5. VĂN PHONG: Tinh tế, mạch lạc, có chiều sâu tư duy
6. KIÊNG KỊ: Không ký tự đặc biệt, không từ tiếng Anh
`
    }

    // 👉 Thêm block bắt buộc dùng vocab nếu có
    if (wordEnList.length > 0) {
      prompt += `

YÊU CẦU BẮT BUỘC VỀ TỪ VỰNG:
- PHẢI sử dụng tất cả các từ sau trong đoạn văn: ${wordEnList}
- Các từ PHẢI được chuyển sang TIẾNG VIỆT một cách tự nhiên, chính xác
- Các từ PHẢI xuất hiện đúng ngữ cảnh, không gượng ép
- TUYỆT ĐỐI KHÔNG giữ nguyên từ tiếng Anh trong đoạn văn
- TUYỆT ĐỐI KHÔNG thêm giải thích hoặc chú thích

LƯU Ý CUỐI: Nếu không có contentType, hãy tự tạo tiêu đề phù hợp với ngữ cảnh.
`
    }

    // Thêm dòng nhắc cuối cùng để đảm bảo
    prompt += `

ĐẦU RA CUỐI CÙNG PHẢI LÀ: Một đoạn văn hoàn chỉnh 100% bằng TIẾNG VIỆT, không có bất kỳ từ tiếng Anh nào, không có giải thích nào khác.
`

    try {
      StreamUtils.setupSSEHeaders(res)

      const stream = await callMistralStream(prompt)
      await StreamUtils.processOllamaStream(stream, res)
    } catch (error) {
      console.error('Stream generation error:', error)
      StreamUtils.sendStreamChunk(res, {
        type: 'error',
        message: error instanceof Error ? error.message : 'Stream generation failed'
      })
      res.end()
    }
  }

  static async evaluateTranslationStream(original: string, userTranslation: string, res: Response): Promise<void> {
    const prompt = `
Original Vietnamese: "${original}"
User's English translation: "${userTranslation}"

Task (in Vietnamese):
1. Đánh giá độ chính xác của bản dịch (score 0-100).
2. Tập trung phân tích **ngữ pháp và từ loại** từng từ, cụm từ trong bản dịch.
3. Chỉ ra các lỗi ngữ pháp, lỗi từ loại (verb, noun, adjective...) kèm gợi ý sửa.
4. Cung cấp phiên bản tiếng Anh chuẩn nhất.
5. Giải thích các lỗi chính ngắn gọn trong 1-2 câu.
6. Cung cấp cấu trúc ngữ pháp chuẩn TOEIC/IELTS.

Output bằng **JSON**, các trường phải như sau:
{
  "score": number,
  "grammar_and_pos_corrections": string,
  "perfect_version": string,
  "mistakes_explanation": string
  "structure_grammar": string
}

**Tất cả phần giải thích và corrections phải bằng tiếng Việt**, phần perfect_version vẫn là tiếng Anh.
**Chỉ trả về JSON thuần túy, KHÔNG sử dụng markdown formatting như \`\`\`json, ký tự đặc biệt, hoặc văn bản giải thích ngoài JSON.**
**Bắt đầu trực tiếp bằng dấu { và kết thúc bằng dấu }**
`

    try {
      StreamUtils.setupSSEHeaders(res)

      const stream = await callMistralStream(prompt)

      await StreamUtils.processOllamaStream(stream, res, (fullResponse) => {
        // Clean the response from markdown formatting
        const cleanedResponse = StreamService.cleanJsonResponse(fullResponse)

        try {
          const parsed = JSON.parse(cleanedResponse)
          parsed.score = Number(parsed.score)

          StreamUtils.sendStreamChunk(res, {
            type: 'parsed',
            data: parsed,
            message: 'Response parsed successfully'
          })
        } catch (parseError) {
          console.error('Failed to parse final response:', parseError)
          console.error('Original response:', fullResponse)
          console.error('Cleaned response:', cleanedResponse)

          StreamUtils.sendStreamChunk(res, {
            type: 'error',
            message: 'Invalid JSON response from AI',
            data: {
              rawResponse: fullResponse,
              cleanedResponse: cleanedResponse,
              parseError: parseError instanceof Error ? parseError.message : 'Unknown parse error'
            }
          })
        }
      })
    } catch (error) {
      console.error('Stream evaluation error:', error)
      StreamUtils.sendStreamChunk(res, {
        type: 'error',
        message: error instanceof Error ? error.message : 'Stream evaluation failed'
      })
      res.end()
    }
  }

  static async generateVocabStream(word: string, res: Response): Promise<void> {
    const prompt = `
Bạn là trợ lý từ vựng song ngữ Anh – Việt.
Chỉ trả về **1 object JSON thuần túy** (KHÔNG sử dụng markdown \`\`\`json):

{
  "word_en": "${word}",
  "pos": "<noun|verb|adj|adv|other>",
  "level": "<A1|A2|B1|B2|C1|C2>",
  "definition_en": "<định nghĩa ngắn gọn tiếng Anh>",
  "definition_vi": "<dịch nghĩa tiếng Việt>",
  "example_en": "<câu ví dụ tiếng Anh>",
  "example_vi": "<câu ví dụ tiếng Việt>",
  "pronunciation": "<cách phát âm>",
  "synonyms": "<các từ đồng nghĩa>",
  "antonyms": "<các từ trái nghĩa>"
}
  
**Bắt đầu trực tiếp bằng dấu { và kết thúc bằng dấu }**
Từ: ${word}
`

    try {
      StreamUtils.setupSSEHeaders(res)

      const stream = await callMistralStream(prompt)

      await StreamUtils.processOllamaStream(stream, res, (fullResponse) => {
        // Clean the response from markdown formatting
        const cleanedResponse = StreamService.cleanJsonResponse(fullResponse)

        try {
          const parsed = JSON.parse(cleanedResponse)

          if (!parsed.word_en || !parsed.definition_en || !parsed.definition_vi) {
            StreamUtils.sendStreamChunk(res, {
              type: 'error',
              message: 'AI trả về thiếu trường bắt buộc'
            })
            return
          }

          StreamUtils.sendStreamChunk(res, {
            type: 'parsed',
            data: parsed,
            message: 'Vocabulary generated successfully'
          })
        } catch (parseError) {
          console.error('Failed to parse vocabulary response:', parseError)
          console.error('Original response:', fullResponse)
          console.error('Cleaned response:', cleanedResponse)

          StreamUtils.sendStreamChunk(res, {
            type: 'error',
            message: 'Invalid JSON response from AI',
            data: {
              rawResponse: fullResponse,
              cleanedResponse: cleanedResponse,
              parseError: parseError instanceof Error ? parseError.message : 'Unknown parse error'
            }
          })
        }
      })
    } catch (error) {
      console.error('Stream vocab generation error:', error)
      StreamUtils.sendStreamChunk(res, {
        type: 'error',
        message: error instanceof Error ? error.message : 'Stream vocab generation failed'
      })
      res.end()
    }
  }
}

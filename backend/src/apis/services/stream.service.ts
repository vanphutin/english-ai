import { Response } from 'express'
import { StreamUtils } from '../utils/stream.utils'
import { callMistralStream } from '~/config/gemini'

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

  static async generateContentStream(level: string, contentType: string, res: Response): Promise<void> {
    let prompt: string

    if (level === 'beginner') {
      prompt = `
    Hãy tạo một đoạn văn tiếng Việt đơn giản, từ 3-6 câu, về chủ đề '${contentType}'.
    
    **Yêu cầu ngữ pháp cơ bản (TOEIC 250-450):**
    - Sử dụng 12 thì, các cấu trúc ngữ pháp cơ bản "
    - Câu khẳng định, phủ định, nghi vấn đơn giản
    - Từ nối cơ bản: và, nhưng, hoặc, vì
    - Cấu trúc: Chủ ngữ + Động từ + Tân ngữ
    
    **Yêu cầu nội dung:**
    - Câu ngắn, từ vựng cơ bản, dễ hiểu
    - Ngữ pháp đơn giản, rõ ràng, phù hợp người mới học
    - Ngôn ngữ tự nhiên, gần gũi, đúng ngữ cảnh
    - Không dùng từ ngữ nhạy cảm về chính trị, tôn giáo
    - Chỉ trả về đoạn văn bằng **tiếng Việt**, không giải thích thêm
  `
    } else if (level === 'medium') {
      prompt = `
    Hãy tạo một đoạn văn tiếng Việt trung cấp, từ 6-8 câu, về chủ đề '${contentType}'.
    
    **Yêu cầu ngữ pháp trung cấp (TOEIC 450-750):**
    - Sử dụng 12 thì, các cấu trúc ngữ pháp phức tạp hơn"
    - Câu điều kiện loại 1: "Nếu trời mưa, tôi sẽ ở nhà"
    - Câu bị động đơn giản: "Cuốn sách được viết bởi..."
    - Mệnh đề quan hệ: "Người mà tôi gặp", "Cuốn sách mà tôi đọc"
    - Từ nối phức tạp hơn: tuy nhiên, do đó, bởi vì, mặc dù
    - So sánh hơn và nhất: "tốt hơn", "tốt nhất"
    
    **Yêu cầu nội dung:**
    - Câu trung bình, từ vựng trung cấp
    - Cấu trúc câu đa dạng, mạch lạc
    - Sử dụng một số thành ngữ thông dụng
    - Nội dung hấp dẫn, đúng ngữ cảnh
    - Chỉ trả về đoạn văn bằng **tiếng Việt**, không giải thích thêm
  `
    } else {
      prompt = `
    Hãy tạo một đoạn văn tiếng Việt nâng cao, từ 8-12 câu, về chủ đề '${contentType}'.
    
    **Yêu cầu ngữ pháp nâng cao (TOEIC 750-990):**
    - Sử dụng 12 thì, các cấu trúc ngữ pháp phức tạp hơn"
    - Câu điều kiện loại 2, 3: "Nếu tôi có tiền, tôi sẽ...", "Nếu tôi đã biết..."
    - Câu bị động phức tạp: "Việc này được cho là...", "Dự án đang được thực hiện"
    - Mệnh đề danh từ: "Việc anh ấy đến muộn là...", "Điều tôi lo lắng là..."
    - Cấu trúc đảo ngữ: "Không chỉ... mà còn", "Hiếm khi nào..."
    - Liên từ phức tạp: do đó, tuy nhiên, dù sao đi nữa, bên cạnh đó
    - Cấu trúc nhấn mạnh: "Chính việc này...", "Điều quan trọng nhất là..."
    
    **Yêu cầu nội dung:**
    - Câu dài, từ vựng chuyên sâu
    - Cấu trúc câu phức tạp, đa tầng
    - Sử dụng thành ngữ, tục ngữ phù hợp
    - Nội dung sâu sắc, có chiều sâu tư duy
    - Ngôn ngữ tinh tế, mạch lạc
    - Chỉ trả về đoạn văn bằng **tiếng Việt**, không giải thích thêm
  `
    }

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
  "example_vi": "<câu ví dụ tiếng Việt>"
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

// import { Response } from 'express'
// import { StreamUtils } from '../utils/stream.utils'
// import { callMistralStream, callMistral } from '~/config/gemini_old'
// import { generateContent } from './ai.service'

// export class StreamService {
//   private static cleanJsonResponse(response: string): string {
//     let cleaned = response.replace(/```json\s*/g, '').replace(/```\s*/g, '')
//     cleaned = cleaned.trim()
//     const firstBrace = cleaned.indexOf('{')
//     const lastBrace = cleaned.lastIndexOf('}')
//     if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
//       return cleaned.substring(firstBrace, lastBrace + 1)
//     }
//     return cleaned
//   }

//   /**
//    * 1. Sinh nội dung luyện tập
//    */
//   static async generateContentStream(level: string, contentType: string, res: Response): Promise<void> {
//     let prompt: string
//     if (level === 'beginner') {
//       prompt = `
//     Hãy tạo một đoạn văn bản tiếng Việt đơn giản từ 1-2 câu, về chủ đề '${contentType}'.
//     - Phù hợp cho người mới học tiếng Anh, dùng từ vựng cơ bản.
//     - Cấu trúc câu rõ ràng, dễ dịch sang tiếng Anh.
//     - Chỉ trả về đoạn văn bằng **tiếng Việt**, không giải thích hay thêm thông tin.
//     `
//     } else if (level === 'medium') {
//       prompt = `
//     Hãy tạo một đoạn văn ngắn 5-10 câu về chủ đề '${contentType}'.
//     - Mỗi câu 10-15 từ, sử dụng idioms hoặc từ vựng trung cấp.
//     - Câu có ngữ pháp tự nhiên, dễ hiểu nhưng có độ thử thách vừa phải.
//     - Chỉ trả về đoạn văn bằng **tiếng Việt**, không giải thích hay tóm tắt.
//     `
//     } else {
//       prompt = `
//     Hãy tạo một đoạn văn dài 10-20 câu về chủ đề '${contentType}'.
//     - Mỗi câu 15-20 từ, nội dung sâu, sử dụng từ chuyên ngành và ngữ cảnh phong phú.
//     - Câu phức tạp nhưng vẫn logic, giúp nâng cao trình độ đọc hiểu.
//     - Chỉ trả về đoạn văn bằng **tiếng Việt**, không giải thích hay tóm tắt.
//     `
//     }

//     StreamUtils.setupSSEHeaders(res)

//     try {
//       // thử stream thật
//       const stream = await callMistralStream(prompt)
//       await StreamUtils.processOllamaStream(stream, res)
//     } catch (error) {
//       console.error('generateContentStream stream error → fallback:', error)
//       await this.fallbackTextResponse(prompt, res)
//     }
//   }

//   /**
//    * 2. Đánh giá dịch
//    */
//   static async evaluateTranslationStream(original: string, translation: string, res: Response): Promise<void> {
//     const prompt = `
// Original Vietnamese: "${original}"
// User's English translation: "${translation}"

// Task (in Vietnamese):
// 1. Đánh giá độ chính xác của bản dịch (score 0-100).
// 2. Tập trung phân tích **ngữ pháp và từ loại** từng từ, cụm từ trong bản dịch.
// 3. Chỉ ra các lỗi ngữ pháp, lỗi từ loại (verb, noun, adjective...) kèm gợi ý sửa.
// 4. Cung cấp phiên bản tiếng Anh chuẩn nhất.
// 5. Giải thích các lỗi chính ngắn gọn trong 1-2 câu.

// Output bằng **JSON**, các trường phải như sau:
// {
//   "score": number,
//   "grammar_and_pos_corrections": string,
//   "perfect_version": string,
//   "mistakes_explanation": string
// }

// **Tất cả phần giải thích và corrections phải bằng tiếng Việt**, phần perfect_version vẫn là tiếng Anh.
// Đảm bảo JSON hợp lệ, không có ký tự đặc biệt gây lỗi.
// `

//     StreamUtils.setupSSEHeaders(res)

//     try {
//       // thử stream thật
//       const stream = await callMistralStream(prompt)
//       await StreamUtils.processOllamaStream(stream, res)
//     } catch (error) {
//       console.error('evaluateTranslationStream stream error → fallback:', error)
//       await this.fallbackJsonResponse(prompt, res)
//     }
//   }

//   /**
//    * 3. Sinh từ vựng
//    */
//   static async generateVocabStream(word: string, res: Response): Promise<void> {
//     const prompt = `
//       Generate vocabulary details for word: "${word}".
//       Return JSON: { "word": string, "definition": string, "examples": string[] }
//     `

//     StreamUtils.setupSSEHeaders(res)

//     try {
//       // thử stream thật
//       const stream = await callMistralStream(prompt)
//       await StreamUtils.processOllamaStream(stream, res)
//     } catch (error) {
//       console.error('generateVocabStream stream error → fallback:', error)
//       await this.fallbackJsonResponse(prompt, res)
//     }
//   }

//   /**
//    * fallback: xử lý khi chỉ có text
//    */
//   private static async fallbackTextResponse(prompt: string, res: Response) {
//     try {
//       const text = await callMistral(prompt)

//       const chunks = text.split(/(\.|\?|!)/)
//       for (const chunk of chunks) {
//         if (chunk.trim()) {
//           StreamUtils.sendStreamChunk(res, {
//             type: 'chunk',
//             message: chunk.trim()
//           })
//           await new Promise((r) => setTimeout(r, 80))
//         }
//       }

//       StreamUtils.sendStreamChunk(res, { type: 'end', message: '[DONE]' })
//       res.end()
//     } catch (err) {
//       console.error('fallbackTextResponse error:', err)
//       StreamUtils.sendStreamChunk(res, { type: 'error', message: 'AI service failed' })
//       res.end()
//     }
//   }

//   /**
//    * fallback: xử lý khi cần JSON
//    */
//   private static async fallbackJsonResponse(prompt: string, res: Response) {
//     try {
//       const text = await callMistral(prompt)
//       const cleaned = this.cleanJsonResponse(text)

//       let parsed: any = null
//       try {
//         parsed = JSON.parse(cleaned)
//       } catch {
//         parsed = { raw: cleaned }
//       }

//       // gửi parsed data như chunk cuối
//       StreamUtils.sendStreamChunk(res, { type: 'parsed', data: parsed })
//       StreamUtils.sendStreamChunk(res, { type: 'end', message: '[DONE]' })
//       res.end()
//     } catch (err) {
//       console.error('fallbackJsonResponse error:', err)
//       StreamUtils.sendStreamChunk(res, { type: 'error', message: 'AI service failed' })
//       res.end()
//     }
//   }
// }

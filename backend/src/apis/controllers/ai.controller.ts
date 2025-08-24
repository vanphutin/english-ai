// import { RequestHandler } from 'express'
// import { generateContent, evaluateTranslation } from '../services/ai.service'
// import { StreamService } from '../services/stream.service'
// import { buildPrompt } from '../utils/promptBuilder'
// import { callMistral } from '~/config/gemini_old'

// /* =========================
//    Legacy (Non-Streaming)
//    ========================= */
// export const handleGenerateContent: RequestHandler = async (req, res) => {
//   try {
//     const { level, contentType } = req.body
//     if (!level || !contentType) {
//       return res.status(400).json({ success: false, message: 'Missing level or contentType' })
//     }

//     const content = await generateContent(level, contentType)
//     return res.json({ success: true, content })
//   } catch (error) {
//     console.error('handleGenerateContent error:', error)
//     return res.status(500).json({ success: false, message: 'Failed to generate content' })
//   }
// }

// export const handleEvaluateTranslation: RequestHandler = async (req, res) => {
//   try {
//     const { original, userTranslation } = req.body
//     if (!original || !userTranslation) {
//       return res.status(400).json({ success: false, message: 'Missing original or userTranslation' })
//     }

//     const result = await evaluateTranslation(original, userTranslation)
//     return res.json({ success: true, ...result })
//   } catch (error) {
//     console.error('handleEvaluateTranslation error:', error)
//     return res.status(500).json({ success: false, message: 'Failed to evaluate translation' })
//   }
// }

// export const generateVocab: RequestHandler = async (req, res) => {
//   try {
//     const { word } = req.body
//     if (!word?.trim()) {
//       return res.status(400).json({ error: 'Thiếu từ vựng' })
//     }

//     const prompt = buildPrompt(word.trim())
//     const raw = await callMistral(prompt)
//     const data = JSON.parse(raw)

//     if (!data.word_en || !data.definition_en || !data.definition_vi) {
//       return res.status(502).json({ error: 'AI trả về thiếu trường' })
//     }

//     return res.json({ success: true, data })
//   } catch (error) {
//     console.error('generateVocab error:', error)
//     return res.status(500).json({ error: 'Lỗi AI service' })
//   }
// }

// /* =========================
//    Streaming Endpoints
//    ========================= */
// export const handleGenerateContentStream: RequestHandler = async (req, res) => {
//   try {
//     const { level, contentType } = req.body
//     if (!level || !contentType) {
//       return res.status(400).json({ success: false, message: 'Missing level or contentType' })
//     }

//     await StreamService.generateContentStream(level, contentType, res)
//   } catch (error) {
//     console.error('handleGenerateContentStream error:', error)
//     return res.status(500).json({ success: false, message: 'Failed to start content stream' })
//   }
// }

// export const handleEvaluateTranslationStream: RequestHandler = async (req, res) => {
//   try {
//     const { original, userTranslation } = req.body
//     if (!original || !userTranslation) {
//       return res.status(400).json({ success: false, message: 'Missing original or userTranslation' })
//     }

//     await StreamService.evaluateTranslationStream(original, userTranslation, res)
//   } catch (error) {
//     console.error('handleEvaluateTranslationStream error:', error)
//     return res.status(500).json({ success: false, message: 'Failed to start evaluation stream' })
//   }
// }

// export const generateVocabStream: RequestHandler = async (req, res) => {
//   try {
//     const { word } = req.body
//     if (!word?.trim()) {
//       return res.status(400).json({ error: 'Thiếu từ vựng' })
//     }

//     await StreamService.generateVocabStream(word.trim(), res)
//   } catch (error) {
//     console.error('generateVocabStream error:', error)
//     return res.status(500).json({ error: 'Lỗi AI stream service' })
//   }
// }

import { RequestHandler } from 'express'
import { generateContent, evaluateTranslation } from '../services/ai.service'
import { StreamService } from '../services/stream.service'
import { buildPrompt } from '../utils/promptBuilder'
import { callMistral } from '~/config/gemini_old'

// Legacy non-streaming endpoints
export const handleGenerateContent: RequestHandler = async (req, res) => {
  try {
    const { level, contentType } = req.body
    console.log('req.body', req.body)

    if (!level || !contentType) {
      res.status(400).json({ success: false, message: 'Missing level or contentType' })
      return
    }

    const content = await generateContent(level, contentType)
    res.json({ success: true, content })
  } catch (error) {
    console.error(error)
    res.status(500).json({ success: false, message: 'Failed to generate content' })
  }
}

export const handleEvaluateTranslation: RequestHandler = async (req, res) => {
  try {
    const { original, userTranslation } = req.body
    if (!original || !userTranslation) {
      res.status(400).json({ success: false, message: 'Missing original or userTranslation' })
      return
    }

    const result = await evaluateTranslation(original, userTranslation)
    res.json({ success: true, ...result })
  } catch (error) {
    console.error(error)
    res.status(500).json({ success: false, message: 'Failed to evaluate translation' })
  }
}

export const generateVocab: RequestHandler = async (req, res) => {
  const { word } = req.body
  if (!word?.trim()) return res.status(400).json({ error: 'Thiếu từ vựng' })

  try {
    const prompt = buildPrompt(word.trim())
    const raw = await callMistral(prompt)
    const data = JSON.parse(raw)
    if (!data.word_en || !data.definition_en || !data.definition_vi) {
      return res.status(502).json({ error: 'AI trả về thiếu trường' })
    }
    res.json({ success: true, data })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Lỗi AI service' })
  }
}

// New streaming endpoints
export const handleGenerateContentStream: RequestHandler = async (req, res) => {
  try {
    const { level, contentType, vocabularyIds = [] } = req.body

    if (!level) {
      res.status(400).json({ success: false, message: 'Missing level ' })
      return
    }

    await StreamService.generateContentStream(level, contentType, vocabularyIds, res)
  } catch (error) {
    console.error('Stream content generation error:', error)
    res.status(500).json({ success: false, message: 'Failed to start content stream' })
  }
}

export const handleEvaluateTranslationStream: RequestHandler = async (req, res) => {
  try {
    const { original, userTranslation } = req.body

    if (!original || !userTranslation) {
      res.status(400).json({ success: false, message: 'Missing original or userTranslation' })
      return
    }

    await StreamService.evaluateTranslationStream(original, userTranslation, res)
  } catch (error) {
    console.error('Stream translation evaluation error:', error)
    res.status(500).json({ success: false, message: 'Failed to start evaluation stream' })
  }
}

export const generateVocabStream: RequestHandler = async (req, res) => {
  try {
    const { word } = req.body

    if (!word?.trim()) {
      res.status(400).json({ error: 'Thiếu từ vựng' })
      return
    }

    await StreamService.generateVocabStream(word.trim(), res)
  } catch (error) {
    console.error('Stream vocab generation error:', error)
    res.status(500).json({ error: 'Lỗi AI stream service' })
  }
}

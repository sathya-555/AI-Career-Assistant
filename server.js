import express from 'express'
import dotenv from 'dotenv'
import { GoogleGenAI } from '@google/genai'

dotenv.config()

import cors from 'cors'

const app = express()

const corsOptions = {
  origin: 'https://ai-career-assistant-wine.vercel.app',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204
}

app.use(cors(corsOptions))
app.options('/api/ai', cors(corsOptions))
app.use(express.json({ limit: '2mb' }))


if (!process.env.GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY missing in .env')
  process.exit(1)
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

app.post('/api/ai', async (req, res) => {
  console.log('AI request received:', req.body?.task)

  try {
    const { task, content } = req.body

    if (!task || !content || typeof content !== 'string') {
      return res.status(400).json({
        error: 'Please provide required information.',
      })
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: `${task}\n\n${content}`,
    })

    console.log('Gemini response received')

    return res.status(200).json({
      result: response.text || 'No response generated.',
    })
  } catch (error) {
    console.error('AI ERROR:', error)

    return res.status(500).json({
      error: error.message || 'Gemini API request failed.',
    })
  }
})

const PORT = process.env.PORT || 3001

app.listen(PORT, '0.0.0.0', () => {
  console.log(`AI server running on port ${PORT}`)
})
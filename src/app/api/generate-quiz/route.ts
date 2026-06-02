import { NextRequest, NextResponse } from 'next/server'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

export async function POST(req: NextRequest) {
  try {
    const { content, numQuestions = 5 } = await req.json()

    const prompt = `You are an expert educational AI. Generate ${numQuestions} multiple choice questions from this content.

Return ONLY a valid JSON array, no other text:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct": 0,
    "explanation": "Brief explanation of correct answer"
  }
]

Content: ${content}`

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 2000,
        temperature: 0.7,
      }),
    })

    const data = await response.json()
    const text = data.choices[0]?.message?.content || '[]'
    const questions = JSON.parse(text.replace(/```json|```/g, '').trim())

    return NextResponse.json({ questions, success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate quiz' }, { status: 500 })
  }
}
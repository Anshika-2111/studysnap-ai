import { NextRequest, NextResponse } from 'next/server'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

export async function POST(req: NextRequest) {
  try {
    const { content, format, marksType } = await req.json()

    const formatInstructions: Record<string, string> = {
      'Bullet Points': 'Format as clear bullet points starting with •',
      'Paragraph': 'Write in clear, concise paragraphs.',
      'Flashcards': 'Create Q&A flashcard pairs in format Q: ... A: ...',
      'Viva Style': 'Format as Viva/interview style Q&A pairs.',
    }

    const markInstructions: Record<string, string> = {
      '2 Marks': 'Keep answers brief, 2-3 sentences each. Perfect for 2 mark questions.',
      '5 Marks': 'Write detailed answers with 5-8 sentences each. Include examples.',
      '10 Marks': 'Write comprehensive answers with examples, diagrams description, and applications.',
      'Detailed Notes': 'Generate comprehensive study notes covering all key concepts in detail.',
    }

    const prompt = `You are an expert educational AI assistant helping students prepare for exams.

Generate exam-ready study notes from the following content.

Format: ${formatInstructions[format] || 'Use bullet points'}
Answer Length: ${markInstructions[marksType] || 'Detailed'}

Content to summarize:
${content}

Generate well-structured, student-friendly notes that are easy to memorize and perfect for exam preparation. Include key terms, important formulas if any, and highlight critical points.`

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
    const notes = data.choices[0]?.message?.content || ''

    return NextResponse.json({ notes, success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate notes' }, { status: 500 })
  }
}
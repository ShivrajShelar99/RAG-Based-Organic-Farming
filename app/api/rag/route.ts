import { NextResponse } from 'next/server'

type RagRequestBody = {
  question?: string
}

export async function POST(req: Request) {
  try {
    const body: RagRequestBody = await req.json()
    const question = (body?.question || '').trim()
    if (!question) {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 })
    }

    const hfApiUrl = process.env.HF_RAG_API_URL
    const hfApiKey = process.env.HF_API_KEY

    if (!hfApiUrl || !hfApiKey) {
      const missing = [
        !hfApiUrl ? 'HF_RAG_API_URL' : null,
        !hfApiKey ? 'HF_API_KEY' : null,
      ].filter(Boolean)
      return NextResponse.json({ error: `Server is missing Hugging Face configuration: ${missing.join(', ')}` }, { status: 500 })
    }

    const response = await fetch(hfApiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${hfApiKey}`
      },
      body: JSON.stringify({
        inputs: question,
        parameters: {
          max_length: 150,
          temperature: 0.7
        }
      })
    })

    if (!response.ok) {
      const text = await response.text()
      return NextResponse.json({ error: `Hugging Face error: ${response.status} ${text}` }, { status: 502 })
    }

    const data = await response.json()

    // Try to normalize common HF response shapes
    let answer: string = ''
    if (typeof data === 'string') {
      answer = data
    } else if (Array.isArray(data)) {
      const first = data[0]
      answer = (first?.generated_text || first?.answer || JSON.stringify(first))
    } else if (typeof data === 'object' && data) {
      answer = (data.generated_text || data.answer || data.output || JSON.stringify(data))
    }

    answer = (answer || '').toString().trim()
    if (!answer) {
      answer = 'No answer returned from the model.'
    }

    return NextResponse.json({ answer })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Unexpected server error' }, { status: 500 })
  }
}



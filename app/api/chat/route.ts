import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { buildMessages, parseAIResponse } from '@/lib/ai/lead-qualifier'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { ChatMessage } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const { message, history, leadId } = (await req.json()) as {
      message?: unknown
      history?: ChatMessage[]
      leadId?: string
    }

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Invalid message' }, { status: 400 })
    }

    const safeHistory = Array.isArray(history) ? history : []
    const messages = buildMessages(safeHistory, message)
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.7,
      response_format: { type: 'json_object' },
    })

    const rawResponse = completion.choices[0].message.content ?? ''
    const parsed = parseAIResponse(rawResponse)
    const now = new Date().toISOString()
    const updatedHistory: ChatMessage[] = [
      ...safeHistory,
      { role: 'user', content: message, timestamp: now },
      { role: 'assistant', content: parsed.message, timestamp: new Date().toISOString() },
    ]

    const leadPayload = {
      ...parsed.extracted,
      services: parsed.extracted.services ?? [],
      qualification_score: parsed.score,
      chat_transcript: updatedHistory,
      updated_at: new Date().toISOString(),
    }

    const supabaseAdmin = getSupabaseAdmin()

    if (leadId) {
      await supabaseAdmin.from('leads').update(leadPayload).eq('id', leadId)
    } else if (parsed.extracted.email) {
      await supabaseAdmin.from('leads').upsert(
        {
          ...leadPayload,
          email: parsed.extracted.email,
          status: 'new',
        },
        { onConflict: 'email' }
      )
    }

    return NextResponse.json({
      message: parsed.message,
      stage: parsed.stage,
      score: parsed.score,
      history: updatedHistory,
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

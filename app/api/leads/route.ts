import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getSupabaseAdmin } from '@/lib/supabase/admin'

const leadSchema = z.object({
  name: z.string().optional(),
  email: z.string().email(),
  company: z.string().optional(),
  budget: z.string().optional(),
  services: z.array(z.string()).default([]),
  timeline: z.string().optional(),
  pain_points: z.string().optional(),
})

export async function GET() {
  const supabaseAdmin = getSupabaseAdmin()
  const { data, error } = await supabaseAdmin
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ leads: data })
}

export async function POST(req: NextRequest) {
  const parsed = leadSchema.safeParse(await req.json())

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const supabaseAdmin = getSupabaseAdmin()
  const { data, error } = await supabaseAdmin
    .from('leads')
    .upsert(
      {
        ...parsed.data,
        status: 'new',
        qualification_score: 0,
        chat_transcript: [],
      },
      { onConflict: 'email' }
    )
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ lead: data }, { status: 201 })
}

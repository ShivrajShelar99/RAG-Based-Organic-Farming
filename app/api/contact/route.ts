// app/api/contact/route.ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabaseClient'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, subject, body: message } = body
    if (!email || !message) return NextResponse.json({ error: 'email and message required' }, { status: 400 })

    const { error } = await supabase.from('messages').insert([{ name, email, subject, body: message }])
    if (error) {
      console.error('Supabase insert error', error)
      return NextResponse.json({ error: 'db error' }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch (err: any) {
    console.error(err)
    return NextResponse.json({ error: err.message || 'unknown' }, { status: 500 })
  }
}

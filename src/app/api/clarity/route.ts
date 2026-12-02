import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'

const schema = z.object({
  problem: z.string().min(1),
  matchedService: z.string().optional(),
  name: z.string().optional(),
  email: z.string().email().optional(),
  locale: z.string().default('en'),
})

export async function POST(req: NextRequest) {
  let body: unknown
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }

  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 })

  const lead = await db.clarityLead.create({ data: parsed.data })
  return NextResponse.json({ ok: true, id: lead.id })
}

import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { sendEmail } from '@/lib/email'

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  organization: z.string().optional(),
  purpose: z.string().min(10),
  datasetId: z.string().optional(),
  locale: z.string().default('en'),
})

export async function POST(req: NextRequest) {
  let body: unknown
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }

  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 })

  const req_ = await db.datasetRequest.create({ data: parsed.data })

  await sendEmail(
    process.env.ADMIN_NOTIFY_EMAIL ?? 'anaisdaoud9@gmail.com',
    `Dataset request from ${parsed.data.name}`,
    `<p><strong>Name:</strong> ${parsed.data.name}<br/><strong>Email:</strong> ${parsed.data.email}<br/><strong>Organization:</strong> ${parsed.data.organization ?? '—'}<br/><strong>Purpose:</strong> ${parsed.data.purpose}</p>`
  )

  return NextResponse.json({ ok: true, id: req_.id })
}

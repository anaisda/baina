import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { sendEmail, contactNotificationHtml } from '@/lib/email'
import { checkRateLimit } from '@/lib/rateLimit'

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(10),
  locale: z.string().default('en'),
  _hp: z.string().max(0, 'Bot'),
})

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') ?? 'unknown'
  if (!checkRateLimit(`contact:${ip}`, 5, 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  let body: unknown
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }

  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 })

  const { _hp, locale, ...data } = parsed.data

  const msg = await db.message.create({ data: { ...data, locale } })

  const { subject, html } = contactNotificationHtml(data)
  await sendEmail(process.env.ADMIN_NOTIFY_EMAIL ?? 'anaisdaoud9@gmail.com', subject, html)

  return NextResponse.json({ ok: true, id: msg.id })
}

import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { sendEmail, bookingConfirmationHtml } from '@/lib/email'
import { checkRateLimit } from '@/lib/rateLimit'

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  topic: z.string().min(1),
  message: z.string().optional(),
  preferredDate: z.string().min(1),
  timeSlot: z.string().min(1),
  locale: z.string().default('en'),
  _hp: z.string().max(0, 'Bot'),
})

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') ?? 'unknown'
  if (!checkRateLimit(`booking:${ip}`, 3, 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  let body: unknown
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }

  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 })

  const { _hp, locale, ...data } = parsed.data

  const booking = await db.booking.create({ data: { ...data, locale } })

  // Confirmation to client
  const { subject, html } = bookingConfirmationHtml({
    name: data.name,
    topic: data.topic,
    date: data.preferredDate,
    time: data.timeSlot,
    locale,
  })
  await sendEmail(data.email, subject, html)

  // Notify admin
  const adminSubject = `New booking: ${data.topic} — ${data.name}`
  const adminHtml = `<p><strong>Name:</strong> ${data.name}<br/><strong>Email:</strong> ${data.email}<br/><strong>Topic:</strong> ${data.topic}<br/><strong>Date:</strong> ${data.preferredDate} ${data.timeSlot}</p>`
  await sendEmail(process.env.ADMIN_NOTIFY_EMAIL ?? 'anaisdaoud9@gmail.com', adminSubject, adminHtml)

  return NextResponse.json({ ok: true, id: booking.id })
}

import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { db } from '@/lib/db'
import { getSession } from '@/lib/session'
import { checkRateLimit } from '@/lib/rateLimit'

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') ?? 'unknown'
  if (!checkRateLimit(`admin-login:${ip}`, 5, 300_000)) {
    return NextResponse.json({ error: 'Too many attempts' }, { status: 429 })
  }

  const { email, password } = await req.json()
  const admin = await db.adminUser.findUnique({ where: { email } })
  if (!admin) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

  const valid = await bcrypt.compare(password, admin.password)
  if (!valid) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

  const session = await getSession()
  session.adminId = admin.id
  session.adminEmail = admin.email
  session.isLoggedIn = true
  await session.save()

  return NextResponse.json({ ok: true })
}

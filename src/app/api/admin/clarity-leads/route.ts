import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireAdmin } from '@/lib/session'

export async function GET() {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const leads = await db.clarityLead.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(leads)
}

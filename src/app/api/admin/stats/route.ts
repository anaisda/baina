import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireAdmin } from '@/lib/session'

export async function GET() {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const [
    newMessages,
    totalMessages,
    totalBookings,
    upcomingBookings,
    clarityLeads,
    datasetRequests,
  ] = await Promise.all([
    db.message.count({ where: { status: 'unread' } }),
    db.message.count(),
    db.booking.count(),
    db.booking.count({ where: { status: 'pending' } }),
    db.clarityLead.count(),
    db.datasetRequest.count(),
  ])

  return NextResponse.json({ newMessages, totalMessages, totalBookings, upcomingBookings, clarityLeads, datasetRequests })
}

'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/cn'
import LogoFull from '@/components/icons/LogoFull'

interface Booking {
  id: string; name: string; email: string; phone?: string; company?: string
  topic: string; preferredDate: string; timeSlot: string; status: string; locale: string; createdAt: string
}

const STATUS_COLORS: Record<string, string> = {
  pending: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  confirmed: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  done: 'text-green-400 bg-green-500/10 border-green-500/20',
  cancelled: 'text-red-400 bg-red-500/10 border-red-500/20',
}

export default function BookingsPage() {
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])

  async function load() {
    const r = await fetch('/api/admin/bookings')
    if (!r.ok) { router.push('/admin/login'); return }
    setBookings(await r.json())
  }

  useEffect(() => { load() }, [])

  async function updateStatus(id: string, status: string) {
    await fetch('/api/admin/bookings', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) })
    load()
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  return (
    <div className="min-h-screen flex bg-[#040e22]">
      <aside className="w-56 flex-shrink-0 bg-[#071433] border-e border-white/[0.06] flex flex-col">
        <div className="p-5 border-b border-white/[0.06]"><LogoFull white height={24} /></div>
        <nav className="flex-1 p-3 space-y-1">
          {[['Dashboard', '/admin/dashboard', '📊'], ['Messages', '/admin/messages', '✉️'], ['Bookings', '/admin/bookings', '📅'], ['Clarity Leads', '/admin/clarity', '✨'], ['Content', '/admin/content', '📝']].map(([l, h, i]) => (
            <Link key={h} href={h} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"><span>{i}</span>{l}</Link>
          ))}
        </nav>
        <div className="p-3">
          <button onClick={logout} className="flex items-center gap-2 px-3 py-2.5 w-full rounded-xl text-sm text-white/40 hover:text-white hover:bg-white/5">Sign out</button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">Bookings</h1>
          <button
            onClick={() => {
              const csv = ['Name,Email,Topic,Date,Time,Status,Locale'].concat(
                bookings.map(b => `${b.name},${b.email},${b.topic},${b.preferredDate},${b.timeSlot},${b.status},${b.locale}`)
              ).join('\n')
              const a = document.createElement('a')
              a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
              a.download = 'bookings.csv'
              a.click()
            }}
            className="btn-outline text-sm py-2 px-4"
          >
            Export CSV
          </button>
        </div>

        <div className="space-y-3">
          {bookings.map(b => (
            <div key={b.id} className="glass rounded-xl p-5 grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
              <div className="md:col-span-2">
                <div className="font-medium text-white">{b.name}</div>
                <div className="text-sm text-white/40">{b.email}</div>
                {b.company && <div className="text-xs text-white/30 mt-0.5">{b.company}</div>}
              </div>
              <div>
                <div className="text-sm text-white/70">{b.topic}</div>
                <div className="text-xs text-white/35">{b.preferredDate} · {b.timeSlot}</div>
              </div>
              <div>
                <span className={cn('text-xs px-2.5 py-1 rounded-full border font-semibold', STATUS_COLORS[b.status] ?? STATUS_COLORS.pending)}>
                  {b.status}
                </span>
              </div>
              <div className="flex gap-2">
                {(['pending', 'confirmed', 'done', 'cancelled'] as const).filter(s => s !== b.status).map(s => (
                  <button
                    key={s}
                    onClick={() => updateStatus(b.id, s)}
                    className="text-xs px-2.5 py-1 rounded-lg border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition-all capitalize"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {bookings.length === 0 && <p className="text-white/30 text-center py-12">No bookings yet.</p>}
        </div>
      </main>
    </div>
  )
}

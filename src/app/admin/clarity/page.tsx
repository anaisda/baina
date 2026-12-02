'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import LogoFull from '@/components/icons/LogoFull'

interface Lead { id: string; problem: string; matchedService?: string; name?: string; email?: string; locale: string; createdAt: string }

export default function ClarityLeadsPage() {
  const router = useRouter()
  const [leads, setLeads] = useState<Lead[]>([])

  useEffect(() => {
    fetch('/api/admin/clarity-leads')
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setLeads)
      .catch(() => router.push('/admin/login'))
  }, [router])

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
        <h1 className="text-2xl font-bold text-white mb-8">Clarity Engine Leads</h1>
        <div className="space-y-3">
          {leads.map(l => (
            <div key={l.id} className="glass rounded-xl p-5">
              <div className="flex items-start justify-between gap-4 mb-2">
                <p className="text-white/70 text-sm flex-1">"{l.problem}"</p>
                <span className="text-xs text-white/30 flex-shrink-0">{new Date(l.createdAt).toLocaleDateString()}</span>
              </div>
              {l.matchedService && (
                <div className="text-xs text-[#a1ddfb]">→ Matched: {l.matchedService}</div>
              )}
              {(l.name || l.email) && (
                <div className="text-xs text-white/40 mt-1">
                  {l.name && <span>{l.name} · </span>}
                  {l.email && <a href={`mailto:${l.email}`} className="hover:text-white">{l.email}</a>}
                </div>
              )}
            </div>
          ))}
          {leads.length === 0 && <p className="text-white/30 text-center py-12">No leads yet.</p>}
        </div>
      </main>
    </div>
  )
}

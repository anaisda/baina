'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Mail, Calendar, Sparkles, Database, LogOut, MessageSquare, ArrowRight } from 'lucide-react'
import LogoFull from '@/components/icons/LogoFull'

interface Stats {
  newMessages: number
  totalMessages: number
  totalBookings: number
  upcomingBookings: number
  clarityLeads: number
  datasetRequests: number
}

const NAV = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: '📊' },
  { label: 'Messages', href: '/admin/messages', icon: '✉️' },
  { label: 'Bookings', href: '/admin/bookings', icon: '📅' },
  { label: 'Clarity Leads', href: '/admin/clarity', icon: '✨' },
  { label: 'Content', href: '/admin/content', icon: '📝' },
]

function AdminNav({ onLogout }: { onLogout: () => void }) {
  return (
    <aside className="w-56 flex-shrink-0 bg-[#071433] border-e border-white/[0.06] flex flex-col">
      <div className="p-5 border-b border-white/[0.06]">
        <LogoFull white height={24} />
        <p className="text-white/30 text-xs mt-1">Admin Panel</p>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {NAV.map(n => (
          <Link
            key={n.href}
            href={n.href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
          >
            <span>{n.icon}</span>
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="p-3">
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-3 py-2.5 w-full rounded-xl text-sm text-white/40 hover:text-white hover:bg-white/5 transition-colors"
        >
          <LogOut size={15} /> Sign out
        </button>
      </div>
    </aside>
  )
}

export default function Dashboard() {
  const router = useRouter()
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setStats)
      .catch(() => router.push('/admin/login'))
  }, [router])

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  if (!stats) return (
    <div className="min-h-screen bg-[#040e22] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#265cc0] border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const cards = [
    { label: 'New Messages', value: stats.newMessages, href: '/admin/messages', color: 'text-[#a1ddfb]', icon: Mail },
    { label: 'Pending Bookings', value: stats.upcomingBookings, href: '/admin/bookings', color: 'text-green-400', icon: Calendar },
    { label: 'Clarity Leads', value: stats.clarityLeads, href: '/admin/clarity', color: 'text-yellow-400', icon: Sparkles },
    { label: 'Dataset Requests', value: stats.datasetRequests, href: '/admin/content', color: 'text-purple-400', icon: Database },
    { label: 'Total Messages', value: stats.totalMessages, href: '/admin/messages', color: 'text-white/60', icon: MessageSquare },
    { label: 'Total Bookings', value: stats.totalBookings, href: '/admin/bookings', color: 'text-white/60', icon: Calendar },
  ]

  return (
    <div className="min-h-screen flex bg-[#040e22]">
      <AdminNav onLogout={logout} />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-white mb-8">Dashboard</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {cards.map(c => {
            const Icon = c.icon
            return (
              <Link
                key={c.label}
                href={c.href}
                className="glass rounded-2xl p-6 group hover:border-[#a1ddfb]/20 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <Icon size={18} className="text-white/40" />
                  <ArrowRight size={14} className="text-white/20 group-hover:text-[#a1ddfb] transition-colors arrow-icon" />
                </div>
                <div className={`text-3xl font-bold mb-1 ${c.color}`}>{c.value}</div>
                <div className="text-white/40 text-sm">{c.label}</div>
              </Link>
            )
          })}
        </div>
      </main>
    </div>
  )
}

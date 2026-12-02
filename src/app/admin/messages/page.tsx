'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Search, Trash2, CheckCheck, Mail, ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/cn'
import LogoFull from '@/components/icons/LogoFull'

interface Message {
  id: string; name: string; email: string; subject: string; message: string
  locale: string; status: string; createdAt: string
}

export default function MessagesPage() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [q, setQ] = useState('')
  const [selected, setSelected] = useState<Message | null>(null)

  async function load() {
    const r = await fetch(`/api/admin/messages?q=${encodeURIComponent(q)}`)
    if (!r.ok) { router.push('/admin/login'); return }
    setMessages(await r.json())
  }

  useEffect(() => { load() }, [q])

  async function markStatus(id: string, status: string) {
    await fetch('/api/admin/messages', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) })
    load()
  }

  async function del(id: string) {
    if (!confirm('Delete this message?')) return
    await fetch('/api/admin/messages', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    setSelected(null)
    load()
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  return (
    <div className="min-h-screen flex bg-[#040e22]">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-[#071433] border-e border-white/[0.06] flex flex-col">
        <div className="p-5 border-b border-white/[0.06]">
          <LogoFull white height={24} />
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {[
            ['Dashboard', '/admin/dashboard', '📊'],
            ['Messages', '/admin/messages', '✉️'],
            ['Bookings', '/admin/bookings', '📅'],
            ['Clarity Leads', '/admin/clarity', '✨'],
            ['Content', '/admin/content', '📝'],
          ].map(([l, h, i]) => (
            <Link key={h} href={h} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors">
              <span>{i}</span>{l}
            </Link>
          ))}
        </nav>
        <div className="p-3">
          <button onClick={logout} className="flex items-center gap-2 px-3 py-2.5 w-full rounded-xl text-sm text-white/40 hover:text-white hover:bg-white/5 transition-colors">
            Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1 flex overflow-hidden">
        {/* List */}
        <div className="w-80 flex-shrink-0 border-e border-white/[0.06] flex flex-col">
          <div className="p-4 border-b border-white/[0.06]">
            <h1 className="text-lg font-bold text-white mb-3">Messages</h1>
            <div className="relative">
              <Search size={14} className="absolute start-3 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search…"
                className="w-full bg-white/[0.04] border border-white/10 rounded-lg ps-8 pe-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#a1ddfb]/30"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {messages.map(m => (
              <button
                key={m.id}
                onClick={() => { setSelected(m); markStatus(m.id, 'read') }}
                className={cn(
                  'w-full text-start px-4 py-3 border-b border-white/[0.04] hover:bg-white/5 transition-colors',
                  selected?.id === m.id && 'bg-[#265cc0]/15',
                  m.status === 'unread' && 'border-s-2 border-s-[#a1ddfb]'
                )}
              >
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-sm font-medium text-white truncate">{m.name}</span>
                  <span className="text-xs text-white/25 flex-shrink-0 ms-2">
                    {new Date(m.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-white/40 truncate">{m.subject}</p>
                <span className={cn('text-xs font-semibold mt-1 inline-block', {
                  'text-[#a1ddfb]': m.status === 'unread',
                  'text-white/30': m.status === 'read',
                  'text-green-400': m.status === 'handled',
                })}>
                  {m.status}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="flex-1 p-8">
          {selected ? (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-xl font-bold text-white flex-1">{selected.subject}</h2>
                <button onClick={() => markStatus(selected.id, 'handled')} className="btn-outline text-sm py-1.5 px-3">
                  <CheckCheck size={13} /> Handled
                </button>
                <button onClick={() => del(selected.id)} className="text-red-400 hover:text-red-300 p-2">
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="glass rounded-xl p-5 mb-5 text-sm text-white/60 space-y-1">
                <div><strong className="text-white/80">From:</strong> {selected.name} &lt;{selected.email}&gt;</div>
                <div><strong className="text-white/80">Locale:</strong> {selected.locale.toUpperCase()}</div>
                <div><strong className="text-white/80">Date:</strong> {new Date(selected.createdAt).toLocaleString()}</div>
              </div>
              <div className="glass rounded-xl p-6 text-white/70 leading-relaxed whitespace-pre-wrap">
                {selected.message}
              </div>
              <div className="mt-4">
                <a
                  href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
                  className="btn-primary text-sm py-2 px-5"
                >
                  <Mail size={13} /> Reply via email
                </a>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-white/25 text-sm">
              Select a message
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

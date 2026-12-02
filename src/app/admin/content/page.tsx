'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import LogoFull from '@/components/icons/LogoFull'

export default function ContentPage() {
  const router = useRouter()
  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const sections = [
    { title: 'Stats & Counters', desc: 'Edit the numbers on the homepage trust band.', icon: '📊' },
    { title: 'Testimonials', desc: 'Add or edit client testimonials.', icon: '💬' },
    { title: 'Case Studies', desc: 'Manage case studies shown on the homepage.', icon: '📋' },
    { title: 'Services', desc: 'Edit service descriptions and pricing.', icon: '⚙️' },
    { title: 'Datasets', desc: 'Add or edit datasets in the catalog.', icon: '🗄️' },
    { title: 'Map Pins', desc: 'Manage global presence pins on the map.', icon: '📍' },
    { title: 'Insights / Blog', desc: 'Publish and manage articles and insights.', icon: '📰' },
  ]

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

      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-white mb-3">Content Editor</h1>
        <p className="text-white/40 text-sm mb-8">All trilingual content (EN / FR / AR). Missing translations are flagged with a warning.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map(s => (
            <div key={s.title} className="glass rounded-2xl p-6 opacity-70">
              <div className="text-3xl mb-3">{s.icon}</div>
              <h3 className="text-white font-semibold mb-1">{s.title}</h3>
              <p className="text-white/40 text-sm mb-3">{s.desc}</p>
              <span className="text-xs text-white/25 border border-white/10 rounded-lg px-3 py-1.5">
                Coming soon — editable via database
              </span>
            </div>
          ))}
        </div>
        <div className="mt-8 glass rounded-xl p-5">
          <p className="text-white/50 text-sm">
            💡 For now, edit content directly in the database using the seed script (<code className="text-[#a1ddfb] text-xs">node scripts/seed.js</code>) or via a database GUI like TablePlus or Prisma Studio (<code className="text-[#a1ddfb] text-xs">./node_modules/.bin/prisma studio</code>).
          </p>
        </div>
      </main>
    </div>
  )
}

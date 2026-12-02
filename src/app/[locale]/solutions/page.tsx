import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { ArrowRight, FlaskConical, Building2, FileText } from 'lucide-react'

export default async function SolutionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations('solutions')

  const solutions = [
    { key: 'lims', slug: 'lims', Icon: FlaskConical, color: '#265cc0' },
    { key: 'hms', slug: 'hospital-management', Icon: Building2, color: '#3b72d8' },
    { key: 'dms', slug: 'document-management', Icon: FileText, color: '#a1ddfb' },
  ]

  return (
    <div className="min-h-screen bg-white">
      <div className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #EEF4FF 60%, #e8edf8 100%)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1600&q=80&fit=crop" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.13] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(38,92,192,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(38,92,192,0.07) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="badge mb-5 inline-block">{t('badge')}</span>
          <h1 className="text-h1 text-[#0f172a] mb-4">{t('title')}</h1>
          <p className="text-[#64748b] text-lg">{t('sub')}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-8">
        {solutions.map(sol => {
          const data = t.raw(`items.${sol.key}`) as { title: string; sub: string; desc: string; cta: string }
          return (
            <div key={sol.key} id={sol.slug} className="glass rounded-2xl p-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                {(() => { const SI = sol.Icon; return <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: `${sol.color}18`, border: `1px solid ${sol.color}30` }}><SI size={28} style={{ color: sol.color }} /></div> })()}
                <div className="text-sm font-semibold mb-2" style={{ color: sol.color }}>{data.sub}</div>
                <h2 className="text-h3 text-[#0f172a] mb-4">{data.title}</h2>
                <p className="text-[#64748b] leading-relaxed mb-6">{data.desc}</p>
                <Link href={`/${locale}/book`} className="btn-primary">
                  {data.cta} <ArrowRight size={15} className="arrow-icon" />
                </Link>
              </div>
              <div className="bg-white rounded-xl p-6 font-mono text-sm text-[#64748b]">
                <div className="text-[#265cc0] mb-3">// {data.title}</div>
                <div className="space-y-1.5">
                  <div><span className="text-[#265cc0]">status</span>: <span className="text-green-400">"production"</span></div>
                  <div><span className="text-[#265cc0]">clients</span>: <span className="text-[#265cc0]">20+</span></div>
                  <div><span className="text-[#265cc0]">integrations</span>: <span className="text-[#475569]">[...]</span></div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

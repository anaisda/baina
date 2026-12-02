import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { ArrowRight, FlaskConical, Building2, FileText, Bot, Microscope, BrainCircuit, Code2, GraduationCap, Database, AudioLines } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const SERVICES: { key: string; slug: string; Icon: LucideIcon; accent: string }[] = [
  { key: 'lims',      slug: 'lims',                Icon: FlaskConical,  accent: '#265cc0' },
  { key: 'hms',       slug: 'hospital-management', Icon: Building2,     accent: '#3b72d8' },
  { key: 'dms',       slug: 'document-management', Icon: FileText,      accent: '#a1ddfb' },
  { key: 'agents',    slug: 'automation-agents',   Icon: Bot,           accent: '#6094e8' },
  { key: 'rnd',       slug: 'rnd-service',         Icon: Microscope,    accent: '#265cc0' },
  { key: 'consulting',slug: 'consulting',           Icon: BrainCircuit,  accent: '#3b72d8' },
  { key: 'dev',       slug: 'software-development',Icon: Code2,         accent: '#a1ddfb' },
  { key: 'training',  slug: 'ai-training',         Icon: GraduationCap, accent: '#6094e8' },
  { key: 'data',      slug: 'data-services',       Icon: Database,      accent: '#265cc0' },
  { key: 'speech',    slug: 'arabic-speech',       Icon: AudioLines,    accent: '#3b72d8' },
]

function ServicesPageContent() {
  const t = useTranslations('services')

  return (
    <div className="min-h-screen bg-white">
      <div className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #EEF4FF 60%, #e8edf8 100%)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1600&q=80&fit=crop" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.13] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(38,92,192,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(38,92,192,0.07) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="badge mb-5 inline-block">{t('badge')}</span>
          <h1 className="text-h1 text-[#0f172a] mb-4">{t('title')}</h1>
          <p className="text-[#64748b] text-lg">{t('sub')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map(s => {
            const data = t.raw(`tabs.${s.key}`) as { label: string; title: string; desc: string; items: string[] }
            const { Icon, accent } = s
            return (
              <Link
                key={s.key}
                href={`services/${s.slug}`}
                className="card-beam relative glass rounded-2xl p-7 group hover:border-[#265cc0]/20 transition-all hover:-translate-y-1 block overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at top left, ${accent}12 0%, transparent 60%)` }}
                />
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${accent}18`, border: `1px solid ${accent}30` }}
                >
                  <Icon size={22} style={{ color: accent }} />
                </div>
                <h2 className="text-lg font-bold text-[#0f172a] mb-2 group-hover:text-[#265cc0] transition-colors">{data.title}</h2>
                <p className="text-[#64748b] text-sm leading-relaxed mb-5">{data.desc}</p>
                <span className="inline-flex items-center gap-1 text-sm font-medium transition-colors" style={{ color: accent }}>
                  Learn more <ArrowRight size={13} className="arrow-icon group-hover:translate-x-1 transition-transform" />
                </span>
                <div
                  className="absolute bottom-0 left-0 right-0 h-[1px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${accent}60, transparent)` }}
                />
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ServicesPageContent

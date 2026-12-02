import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Heart, FlaskConical, GraduationCap, Factory, Landmark, CreditCard, Package } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const INDUSTRY_MAP: Record<string, string> = {
  'healthcare': 'healthcare',
  'pharma-labs': 'pharma',
  'education': 'education',
  'industry': 'industry',
  'public-sector': 'public',
  'finance': 'finance',
  'retail-logistics': 'retail',
}

const ICONS: Record<string, { Icon: LucideIcon; accent: string }> = {
  healthcare: { Icon: Heart,         accent: '#3b72d8' },
  pharma:     { Icon: FlaskConical,  accent: '#6094e8' },
  education:  { Icon: GraduationCap, accent: '#a1ddfb' },
  industry:   { Icon: Factory,       accent: '#3b72d8' },
  public:     { Icon: Landmark,      accent: '#265cc0' },
  finance:    { Icon: CreditCard,    accent: '#6094e8' },
  retail:     { Icon: Package,       accent: '#a1ddfb' },
}

export default async function IndustryDetailPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params
  const key = INDUSTRY_MAP[slug]
  const t = await getTranslations('industries')

  if (!key) {
    return <div className="min-h-screen bg-white flex items-center justify-center text-[#0f172a]">Industry not found</div>
  }

  const data = t.raw(`items.${key}`) as { title: string; desc: string }
  const { Icon, accent } = ICONS[key] ?? { Icon: Landmark, accent: '#265cc0' }

  return (
    <div className="min-h-screen bg-white">
      <div className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #EEF4FF 60%, #e8edf8 100%)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80&fit=crop" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.13] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(38,92,192,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(38,92,192,0.07) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-4xl mx-auto">
          <Link href={`/${locale}/industries`} className="inline-flex items-center gap-1.5 text-sm text-[#94a3b8] hover:text-[#0f172a] transition-colors mb-8">
            <ArrowLeft size={14} className="arrow-icon" /> All industries
          </Link>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5" style={{ background: `${accent}18`, border: `1px solid ${accent}30` }}>
            <Icon size={30} style={{ color: accent }} />
          </div>
          <h1 className="text-h1 text-[#0f172a] mb-4">{data.title}</h1>
          <p className="text-[#64748b] text-xl">{data.desc}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="glass rounded-2xl p-10 text-center">
          <p className="text-[#64748b] mb-7">Explore how Baina serves the {data.title.toLowerCase()} sector — book a discovery call to discuss your specific needs.</p>
          <Link href={`/${locale}/book`} className="btn-primary">
            Book a consultation <ArrowRight size={15} className="arrow-icon" />
          </Link>
        </div>
      </div>
    </div>
  )
}

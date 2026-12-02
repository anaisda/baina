import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Mic, Waves, FlaskConical, Hospital, FileText, Bot, Microscope, BrainCircuit, Code2, GraduationCap, Database, AudioLines } from 'lucide-react'

const SERVICE_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  lims: FlaskConical,
  hms: Hospital,
  dms: FileText,
  agents: Bot,
  rnd: Microscope,
  consulting: BrainCircuit,
  dev: Code2,
  training: GraduationCap,
  data: Database,
  speech: AudioLines,
}
import { getTranslations } from 'next-intl/server'

const SERVICE_MAP: Record<string, string> = {
  'lims': 'lims',
  'hospital-management': 'hms',
  'document-management': 'dms',
  'automation-agents': 'agents',
  'rnd-service': 'rnd',
  'consulting': 'consulting',
  'software-development': 'dev',
  'ai-training': 'training',
  'data-services': 'data',
  'arabic-speech': 'speech',
}

// Icon component rendered in JSX below — no emojis

const SPEECH_DEMOS = [
  {
    label: 'Modern Standard Arabic (MSA)',
    labelAr: 'العربية الفصحى',
    labelFr: 'Arabe standard moderne',
    transcript: '"أكد المدير العام للشركة أن الاستراتيجية الجديدة ستُنفَّذ خلال العام الجاري."',
    wer: 'WER: 4.2%',
    domain: 'Business',
  },
  {
    label: 'Algerian Darija',
    labelAr: 'الدارجة الجزائرية',
    labelFr: 'Darija algérienne',
    transcript: '"واش نبدأو بالاجتماع؟ كل الناس حاضرين."',
    wer: 'WER: 11.8%',
    domain: 'Conversational',
  },
  {
    label: 'Mixed Arabic/French',
    labelAr: 'عربي/فرنسي مختلط',
    labelFr: 'Arabe/Français mixte',
    transcript: '"Le rapport يقول que les résultats هذا الشهر positifs."',
    wer: 'WER: 8.3%',
    domain: 'Office',
  },
]

export async function generateStaticParams() {
  return Object.keys(SERVICE_MAP).map(slug => ({ slug }))
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>
}) {
  const { slug, locale } = await params
  const tabKey = SERVICE_MAP[slug]
  if (!tabKey) notFound()

  const t = await getTranslations('services')
  const tb = await getTranslations('booking')
  const data = t.raw(`tabs.${tabKey}`) as {
    label: string; title: string; desc: string; items: string[]
  }

  const isSpeech = tabKey === 'speech'
  const isAr = locale === 'ar'

  const backLabel = locale === 'fr' ? 'Tous les services' : locale === 'ar' ? 'جميع الخدمات' : 'All services'
  const includedLabel = locale === 'fr' ? 'Ce qui est inclus' : locale === 'ar' ? 'ما يتضمنه' : "What's included"
  const interestedLabel = locale === 'fr' ? `Intéressé par ${data.title} ?` : locale === 'ar' ? `هل أنت مهتم بـ ${data.title}؟` : `Interested in ${data.title}?`
  const ctaSubLabel = locale === 'fr' ? 'Réservez un appel découverte gratuit — aucun engagement.' : locale === 'ar' ? 'احجز مكالمة استكشاف مجانية — بدون أي التزام.' : 'Book a free discovery call — no commitment required.'
  const bookLabel = locale === 'fr' ? 'Réserver une consultation' : locale === 'ar' ? 'احجز استشارة' : 'Book a consultation'
  const contactLabel = locale === 'fr' ? 'Nous contacter' : locale === 'ar' ? 'تواصل معنا' : 'Contact us'
  const demoLabel = locale === 'fr' ? 'Démonstrations' : locale === 'ar' ? 'عروض توضيحية' : 'Live demos'
  const demoSub = locale === 'fr' ? 'Exemples de transcription par dialecte.' : locale === 'ar' ? 'أمثلة على النسخ حسب اللهجة.' : 'Sample transcriptions by dialect and domain.'

  return (
    <div className="min-h-screen bg-white" dir={isAr ? 'rtl' : 'ltr'}>
      {/* Page hero */}
      <div
        className="relative pt-32 pb-24 px-6 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #EEF4FF 60%, #e8edf8 100%)' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1600&q=80&fit=crop" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.13] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(38,92,192,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(38,92,192,0.07) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-4xl mx-auto">
          <Link
            href={`/${locale}/services`}
            className="inline-flex items-center gap-1.5 text-sm text-[#94a3b8] hover:text-[#0f172a] transition-colors mb-8"
          >
            <ArrowLeft size={14} className={isAr ? 'rotate-180' : ''} />
            {backLabel}
          </Link>
          {(() => { const SvcIcon = SERVICE_ICONS[tabKey]; return SvcIcon ? <div className="w-14 h-14 rounded-2xl bg-[#265cc0]/20 border border-[#265cc0]/30 flex items-center justify-center text-[#265cc0] mb-5"><SvcIcon size={28} /></div> : null })()}
          <h1 className="text-h1 text-[#0f172a] mb-5">{data.title}</h1>
          <p className="text-[#64748b] text-xl leading-relaxed max-w-2xl">{data.desc}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${locale}/book`} className="btn-primary">
              {tb('form.submit')} <ArrowRight size={15} className={isAr ? 'rotate-180' : ''} />
            </Link>
            <Link href={`/${locale}/contact`} className="btn-outline">
              {contactLabel}
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Features */}
        <h2 className="text-h3 text-[#0f172a] mb-8">{includedLabel}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-14">
          {data.items.map((item: string, i: number) => (
            <div key={i} className="glass rounded-xl p-5 flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-[#265cc0]/20 border border-[#265cc0]/30 flex items-center justify-center flex-shrink-0 text-[#265cc0] font-bold text-sm">
                {String(i + 1).padStart(2, '0')}
              </div>
              <p className="text-[#334155] text-sm leading-relaxed">{item}</p>
            </div>
          ))}
        </div>

        {/* Arabic Speech AI demo section */}
        {isSpeech && (
          <div className="mb-14">
            <h2 className="text-h3 text-[#0f172a] mb-2">{demoLabel}</h2>
            <p className="text-[#94a3b8] text-sm mb-8">{demoSub}</p>

            <div className="space-y-4">
              {SPEECH_DEMOS.map((demo, i) => {
                const demoLabel = locale === 'ar' ? demo.labelAr : locale === 'fr' ? demo.labelFr : demo.label
                return (
                  <div key={i} className="glass rounded-2xl p-6">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#265cc0]/20 border border-[#265cc0]/30 flex items-center justify-center text-[#265cc0]">
                          <Mic size={16} />
                        </div>
                        <div>
                          <div className="text-[#0f172a] font-medium text-sm">{demoLabel}</div>
                          <div className="text-[#94a3b8] text-xs">{demo.domain}</div>
                        </div>
                      </div>
                      <span className="text-xs text-[#265cc0] font-mono">{demo.wer}</span>
                    </div>

                    {/* Fake waveform visualization */}
                    <div className="flex items-center gap-0.5 h-8 mb-4">
                      {Array.from({ length: 48 }).map((_, j) => (
                        <div
                          key={j}
                          className="flex-1 rounded-full bg-[#265cc0]/30"
                          style={{
                            height: `${20 + Math.abs(Math.sin(j * 0.7 + i)) * 60}%`,
                          }}
                        />
                      ))}
                    </div>

                    {/* Transcript */}
                    <div className="bg-white/4 rounded-xl p-4 border border-[#f1f5f9]">
                      <div className="flex items-center gap-1.5 mb-2">
                        <Waves size={12} className="text-[#265cc0]/60" />
                        <span className="text-xs text-[#94a3b8] uppercase tracking-wide">
                          {locale === 'ar' ? 'النص المُفرَّغ' : locale === 'fr' ? 'Transcription' : 'Transcript'}
                        </span>
                      </div>
                      <p className="text-[#334155] text-sm leading-relaxed font-mono" dir="auto">
                        {demo.transcript}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            <p className="text-[#94a3b8] text-xs mt-4 text-center">
              {locale === 'ar'
                ? 'معدل خطأ الكلمة (WER) على بيانات الاختبار الداخلية. الأداء الفعلي يعتمد على البيانات.'
                : locale === 'fr'
                ? 'WER mesuré sur données de test internes. Les performances réelles dépendent du domaine et des données.'
                : 'WER measured on internal test data. Real-world performance depends on domain and data quality.'}
            </p>
          </div>
        )}

        {/* CTA */}
        <div
          className="rounded-2xl p-10 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #071433 0%, #0a1f4f 100%)' }}
        >
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-80 h-40 rounded-full bg-[#265cc0]/20 blur-[60px]" />
          </div>
          <h2 className="text-2xl font-bold text-[#0f172a] mb-3 relative">{interestedLabel}</h2>
          <p className="text-[#64748b] mb-7 relative">{ctaSubLabel}</p>
          <Link href={`/${locale}/book`} className="btn-primary relative">
            {bookLabel} <ArrowRight size={15} className={`${isAr ? 'rotate-180' : ''}`} />
          </Link>
        </div>
      </div>
    </div>
  )
}

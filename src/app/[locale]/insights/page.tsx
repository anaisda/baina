import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const INSIGHTS = [
  {
    slug: 'lims-implementation-guide',
    category: 'LIMS',
    titleEn: 'How to choose and implement a LIMS for a pharmaceutical lab',
    titleFr: 'Comment choisir et mettre en œuvre un LIMS pour un laboratoire pharmaceutique',
    titleAr: 'كيفية اختيار وتطبيق نظام LIMS لمختبر صيدلاني',
    excerptEn: 'A practical guide to selecting the right laboratory information management system — from requirements gathering to go-live.',
    excerptFr: "Un guide pratique pour sélectionner le bon LIMS — des exigences à la mise en service.",
    excerptAr: 'دليل عملي لاختيار نظام إدارة معلومات المختبر المناسب — من تجميع المتطلبات إلى الإطلاق.',
    date: '2025-10',
    readMin: 8,
  },
  {
    slug: 'arabic-nlp-state-of-art',
    category: 'Research',
    titleEn: 'Arabic NLP in 2025: state of the art and practical gaps',
    titleFr: "TALN arabe en 2025 : état de l'art et lacunes pratiques",
    titleAr: 'معالجة اللغة العربية الطبيعية عام 2025: أحدث التطورات والفجوات العملية',
    excerptEn: 'An honest review of what Arabic NLP models can and cannot do today, and where the real research gaps remain.',
    excerptFr: "Un examen honnête de ce que les modèles TALN arabe peuvent et ne peuvent pas faire aujourd'hui.",
    excerptAr: 'مراجعة صادقة لما يمكن ولا يمكن لنماذج معالجة اللغة الطبيعية العربية القيام به اليوم.',
    date: '2025-09',
    readMin: 12,
  },
  {
    slug: 'ai-in-algerian-healthcare',
    category: 'Healthcare',
    titleEn: 'AI adoption in Algerian healthcare: challenges and opportunities',
    titleFr: "L'adoption de l'IA dans la santé algérienne : défis et opportunités",
    titleAr: 'اعتماد الذكاء الاصطناعي في الرعاية الصحية الجزائرية: التحديات والفرص',
    excerptEn: 'An on-the-ground perspective on integrating AI in Algerian hospitals — what works, what does not, and what is next.',
    excerptFr: "Une perspective terrain sur l'intégration de l'IA dans les hôpitaux algériens.",
    excerptAr: 'منظور ميداني حول دمج الذكاء الاصطناعي في المستشفيات الجزائرية.',
    date: '2025-08',
    readMin: 10,
  },
]

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const isAr = locale === 'ar'

  function localTitle(ins: (typeof INSIGHTS)[0]) {
    if (locale === 'fr') return ins.titleFr
    if (locale === 'ar') return ins.titleAr
    return ins.titleEn
  }
  function localExcerpt(ins: (typeof INSIGHTS)[0]) {
    if (locale === 'fr') return ins.excerptFr
    if (locale === 'ar') return ins.excerptAr
    return ins.excerptEn
  }

  const pageTitle = locale === 'fr' ? 'Insights' : locale === 'ar' ? 'مقالات وأبحاث' : 'Insights'
  const pageH1 = locale === 'fr' ? 'Recherche, guides et perspectives.' : locale === 'ar' ? 'بحوث وأدلة ومنظورات.' : 'Research, guides and perspectives.'
  const pageSub = locale === 'fr'
    ? 'Des insights pratiques de notre équipe sur l\'IA, les logiciels et les industries que nous servons.'
    : locale === 'ar'
    ? 'رؤى عملية من فريقنا حول الذكاء الاصطناعي والبرمجيات والصناعات التي نخدمها.'
    : 'Practical insights from our team on AI, software and the industries we serve.'
  const readLabel = locale === 'fr' ? 'Lire l\'article' : locale === 'ar' ? 'اقرأ المقال' : 'Read article'
  const minLabel = locale === 'fr' ? 'min de lecture' : locale === 'ar' ? 'د قراءة' : 'min read'

  return (
    <div className="min-h-screen bg-white" dir={isAr ? 'rtl' : 'ltr'}>
      <div
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #EEF4FF 60%, #e8edf8 100%)' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1600&q=80&fit=crop" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.13] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(38,92,192,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(38,92,192,0.07) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="badge mb-5 inline-block">{pageTitle}</span>
          <h1 className="text-h1 text-[#0f172a] mb-4">{pageH1}</h1>
          <p className="text-[#64748b] text-lg">{pageSub}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16 space-y-6">
        {INSIGHTS.map(ins => (
          <Link
            key={ins.slug}
            href={`/${locale}/insights/${ins.slug}`}
            className="block glass rounded-2xl p-7 group hover:border-[#a1ddfb]/20 transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="badge text-xs">{ins.category}</span>
              <span className="text-[#cbd5e1] text-xs">{ins.date} · {ins.readMin} {minLabel}</span>
            </div>
            <h2 className="text-xl font-bold text-[#0f172a] mb-2 group-hover:text-[#265cc0] transition-colors">
              {localTitle(ins)}
            </h2>
            <p className="text-[#64748b] text-sm leading-relaxed mb-5">{localExcerpt(ins)}</p>
            <span className="inline-flex items-center gap-1.5 text-sm text-[#265cc0] font-medium">
              {readLabel}
              <ArrowRight size={13} className={`transition-transform group-hover:translate-x-1 ${isAr ? 'rotate-180' : ''}`} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}

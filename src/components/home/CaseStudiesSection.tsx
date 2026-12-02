'use client'
import { useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Microscope, Building2, FileText, Bot } from 'lucide-react'

const CASES = [
  {
    Icon: Microscope,
    slug: 'pharmaceutical-lims',
    industryEn: 'Pharmaceutical', industryFr: 'Pharmaceutique', industryAr: 'صناعة الأدوية',
    titleEn: 'LIMS for a 50-person pharmaceutical lab',
    titleFr: 'LIMS pour un laboratoire pharmaceutique de 50 personnes',
    titleAr: 'نظام LIMS لمختبر صيدلاني يضم 50 شخصاً',
    metricValue: '80%', metricLabel: 'faster reporting',
    tags: ['LIMS', 'GMP', 'Automation'],
    accent: '#265cc0',
    num: '01',
    image: 'https://images.unsplash.com/photo-1532094349884-543290059800?w=600&q=80&fit=crop&crop=center',
  },
  {
    Icon: Building2,
    slug: 'hospital-management-algiers',
    industryEn: 'Healthcare', industryFr: 'Santé', industryAr: 'الرعاية الصحية',
    titleEn: 'Hospital management system — Algiers clinic',
    titleFr: "Système de gestion hospitalière — clinique d'Alger",
    titleAr: 'نظام إدارة مستشفى — عيادة الجزائر العاصمة',
    metricValue: '90d', metricLabel: 'to production',
    tags: ['HMS', 'EMR', 'Healthcare'],
    accent: '#3b72d8',
    num: '02',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80&fit=crop&crop=center',
  },
  {
    Icon: FileText,
    slug: 'document-ai-legal',
    industryEn: 'Legal', industryFr: 'Juridique', industryAr: 'القانوني',
    titleEn: 'AI document management for a law firm',
    titleFr: "Gestion documentaire IA pour un cabinet d'avocats",
    titleAr: 'إدارة المستندات بالذكاء الاصطناعي لمكتب محاماة',
    metricValue: '10k+', metricLabel: 'docs/month',
    tags: ['DMS', 'NLP', 'Arabic AI'],
    accent: '#6094e8',
    num: '03',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80&fit=crop&crop=center',
  },
  {
    Icon: Bot,
    slug: 'automation-agents-finance',
    industryEn: 'Finance', industryFr: 'Finance', industryAr: 'المالية',
    titleEn: 'Workflow automation for financial services',
    titleFr: 'Automatisation des flux de travail — services financiers',
    titleAr: 'أتمتة سير العمل لشركة خدمات مالية',
    metricValue: '5min', metricLabel: 'vs 4h before',
    tags: ['Automation', 'Agents', 'Finance'],
    accent: '#3b72d8',
    num: '04',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80&fit=crop&crop=center',
  },
]

export default function CaseStudiesSection() {
  const t = useTranslations('caseStudies')
  const locale = useLocale()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const isAr = locale === 'ar'

  function loc(c: (typeof CASES)[0], field: 'title' | 'industry') {
    if (field === 'title') return locale === 'fr' ? c.titleFr : locale === 'ar' ? c.titleAr : c.titleEn
    return locale === 'fr' ? c.industryFr : locale === 'ar' ? c.industryAr : c.industryEn
  }

  return (
    <section ref={ref} className="py-32 px-6 bg-[#f8fafc] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.span className="badge" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
              {t('badge')}
            </motion.span>
            <motion.h2
              className="text-h2 text-[#0f172a] mt-4"
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              animate={inView ? { opacity: 1, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              {t('title')}
            </motion.h2>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
            <Link
              href={`/${locale}/solutions`}
              className="inline-flex items-center gap-2 text-sm text-[#265cc0] hover:text-[#1a4ba8] transition-colors font-medium"
            >
              {t('viewAll')}
              <ArrowRight size={14} className={isAr ? 'rotate-180' : ''} />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CASES.map((c, i) => {
            const { Icon } = c
            return (
              <motion.div
                key={c.slug}
                className="card-glow relative group overflow-hidden rounded-2xl flex flex-col"
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                dir={isAr ? 'rtl' : 'ltr'}
              >
                {/* Image banner */}
                <div className="relative h-44 overflow-hidden flex-shrink-0">
                  <Image
                    src={c.image}
                    alt={loc(c, 'industry')}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b35]/80 via-[#0d1b35]/20 to-transparent" />
                  {/* Industry chip */}
                  <div className="absolute bottom-3 start-4">
                    <span
                      className="text-xs font-bold tracking-widest uppercase text-white px-2.5 py-1 rounded-full backdrop-blur-sm"
                      style={{ background: `${c.accent}90`, border: `1px solid rgba(255,255,255,0.25)` }}
                    >
                      {loc(c, 'industry')}
                    </span>
                  </div>
                  {/* Ghost number */}
                  <div className="absolute top-2 end-3 text-6xl font-black text-white/15 select-none leading-none" aria-hidden="true">
                    {c.num}
                  </div>
                </div>

                {/* Card content */}
                <div className="p-6 flex flex-col flex-1 relative overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{ background: `radial-gradient(ellipse at top left, ${c.accent}08 0%, transparent 60%)` }}
                  />

                  <div className="flex items-center gap-2.5 mb-3 relative z-10">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{ background: `${c.accent}12`, border: `1px solid ${c.accent}25` }}
                    >
                      <Icon size={16} style={{ color: c.accent }} />
                    </div>
                  </div>

                  <h3 className="text-[#0f172a] font-bold text-lg leading-snug mb-4 relative z-10 flex-1">
                    {loc(c, 'title')}
                  </h3>

                  <div
                    className="flex items-baseline gap-2 mb-4 relative z-10"
                    style={{ borderLeft: `2px solid ${c.accent}`, paddingLeft: '0.75rem' }}
                  >
                    <span className="text-2xl font-black" style={{ color: c.accent }}>{c.metricValue}</span>
                    <span className="text-[#64748b] text-sm">{c.metricLabel}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 relative z-10">
                    {c.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full text-[#64748b] group-hover:text-[#265cc0] transition-colors"
                        style={{ border: `1px solid ${c.accent}20`, background: `${c.accent}06` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div
                    className="absolute bottom-0 left-0 right-0 h-[1px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                    style={{ background: `linear-gradient(90deg, ${c.accent}, transparent)` }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Heart, FlaskConical, GraduationCap, Factory, Landmark, CreditCard, Package } from 'lucide-react'

const INDUSTRIES = [
  { key: 'healthcare',  slug: 'healthcare',       Icon: Heart,         accent: '#3b72d8' },
  { key: 'pharma',      slug: 'pharma-labs',       Icon: FlaskConical,  accent: '#265cc0' },
  { key: 'education',   slug: 'education',         Icon: GraduationCap, accent: '#6094e8' },
  { key: 'industry',    slug: 'industry',          Icon: Factory,       accent: '#3b72d8' },
  { key: 'public',      slug: 'public-sector',     Icon: Landmark,      accent: '#265cc0' },
  { key: 'finance',     slug: 'finance',           Icon: CreditCard,    accent: '#6094e8' },
  { key: 'retail',      slug: 'retail-logistics',  Icon: Package,       accent: '#3b72d8' },
]

export default function IndustriesSection() {
  const t = useTranslations('industries')
  const locale = useLocale()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const isAr = locale === 'ar'

  return (
    <section ref={ref} className="py-32 px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span className="badge" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
            {t('badge')}
          </motion.span>
          <motion.h2
            className="text-h2 text-[#0f172a] mt-4 mb-3"
            initial={{ opacity: 0, filter: 'blur(8px)' }}
            animate={inView ? { opacity: 1, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {t('title')}
          </motion.h2>
          <motion.p
            className="text-[#64748b] max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            {t('sub')}
          </motion.p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {INDUSTRIES.map((ind, i) => {
            const data = t.raw(`items.${ind.key}`) as { title: string; desc: string }
            const { Icon, accent } = ind
            return (
              <motion.div
                key={ind.key}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.04 * i, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={`/${locale}/industries/${ind.slug}`}
                  className="card-beam relative flex flex-col items-center text-center gap-3 p-5 rounded-2xl group transition-all duration-300 overflow-hidden block border border-[#e8edf5] bg-white hover:border-[#265cc0]/20 hover:shadow-md hover:shadow-[#265cc0]/8"
                  dir={isAr ? 'rtl' : 'ltr'}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                    style={{ background: `radial-gradient(ellipse at center, ${accent}08 0%, transparent 70%)` }}
                  />

                  <div
                    className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ background: `${accent}10`, border: `1px solid ${accent}20` }}
                  >
                    <Icon size={18} style={{ color: accent }} />
                    <div
                      className="absolute inset-0 rounded-xl blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-500"
                      style={{ background: accent }}
                    />
                    <Icon size={18} className="relative z-10" style={{ color: accent }} />
                  </div>

                  <span className="text-[#334155] text-sm font-semibold group-hover:text-[#0f172a] transition-colors leading-tight">
                    {data.title}
                  </span>

                  <span className="text-[#94a3b8] text-xs leading-snug hidden lg:block group-hover:text-[#64748b] transition-colors">
                    {data.desc}
                  </span>

                  <ArrowRight
                    size={12}
                    className="text-[#cbd5e1] group-hover:text-[#265cc0] transition-all duration-300 group-hover:translate-x-0.5 arrow-icon"
                  />

                  <div
                    className="absolute bottom-0 left-0 right-0 h-[1px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                    style={{ background: `linear-gradient(90deg, transparent, ${accent}60, transparent)` }}
                  />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

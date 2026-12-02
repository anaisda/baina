'use client'
import { useState, useRef } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/cn'

const TABS = [
  { key: 'lims', slug: 'lims' },
  { key: 'hms', slug: 'hospital-management' },
  { key: 'dms', slug: 'document-management' },
  { key: 'agents', slug: 'automation-agents' },
  { key: 'rnd', slug: 'rnd-service' },
  { key: 'consulting', slug: 'consulting' },
  { key: 'dev', slug: 'software-development' },
  { key: 'training', slug: 'ai-training' },
  { key: 'data', slug: 'data-services' },
  { key: 'speech', slug: 'arabic-speech' },
]

export default function ServicesSection() {
  const t = useTranslations('services')
  const locale = useLocale()
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const tab = TABS[active]
  const data = t.raw(`tabs.${tab.key}`) as {
    label: string; title: string; desc: string; items: string[]
  }

  return (
    <section ref={ref} className="py-28 px-6 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 max-w-2xl">
          <motion.span
            className="badge"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
          >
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
            className="text-[#64748b]"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            {t('sub')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
          {/* Left: tab list */}
          <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {TABS.map((tab, i) => (
              <button
                key={tab.key}
                onClick={() => setActive(i)}
                className={cn(
                  'flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all text-start whitespace-nowrap lg:whitespace-normal flex-shrink-0',
                  active === i
                    ? 'bg-[#265cc0] text-white shadow-md shadow-[#265cc0]/20'
                    : 'text-[#475569] hover:text-[#0f172a] hover:bg-white border border-transparent hover:border-[#e2e8f0]'
                )}
              >
                {t(`tabs.${tab.key}.label`)}
              </button>
            ))}
          </div>

          {/* Right: content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="glass rounded-2xl p-8"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3 className="text-h3 text-[#0f172a] mb-3">{data.title}</h3>
              <p className="text-[#475569] mb-7 leading-relaxed">{data.desc}</p>

              <ul className="space-y-2.5 mb-8">
                {data.items.map((item: string, j: number) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-[#334155]">
                    <span className="mt-1 w-4 h-4 rounded-full border border-[#265cc0]/30 flex-shrink-0 flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#265cc0]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href={`/${locale}/services/${tab.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#265cc0] hover:text-[#1a4ba8] transition-colors"
              >
                Learn more <ArrowRight size={14} className="arrow-icon" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 text-center">
          <Link href={`/${locale}/services`} className="btn-outline">
            {t('viewAll')}
          </Link>
        </div>
      </div>
    </section>
  )
}

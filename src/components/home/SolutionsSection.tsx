'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Search, FileText } from 'lucide-react'

function LabMockup() {
  return (
    <div className="bg-[#040e22] rounded-xl overflow-hidden text-xs font-mono p-4 select-none">
      <div className="flex items-center gap-1.5 mb-3">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        <span className="ms-2 text-white/20">BainaLab · Sample Tracker</span>
      </div>
      <div className="space-y-1.5">
        {[
          ['SMP-2024-0041', 'Blood', 'Received', '#22c55e'],
          ['SMP-2024-0042', 'Urine', 'Analysis', '#f59e0b'],
          ['SMP-2024-0043', 'Tissue', 'Complete', '#a1ddfb'],
        ].map(([id, type, status, color]) => (
          <div key={id} className="flex items-center gap-3 py-1.5 px-2 rounded-lg bg-white/[0.03]">
            <span className="text-[#a1ddfb]">{id}</span>
            <span className="text-white/40 flex-1">{type}</span>
            <span style={{ color: color as string }} className="font-semibold">{status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function HospitalMockup() {
  return (
    <div className="bg-[#040e22] rounded-xl overflow-hidden text-xs font-mono p-4 select-none">
      <div className="flex items-center gap-1.5 mb-3">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        <span className="ms-2 text-white/20">BainaHealth · Dashboard</span>
      </div>
      <div className="grid grid-cols-2 gap-2 mb-3">
        {[['48', 'In-patients'], ['12', 'Appointments'], ['3', 'Surgeries'], ['96%', 'Bed occupancy']].map(([v, l]) => (
          <div key={l} className="bg-white/[0.03] rounded-lg p-2 text-center">
            <div className="text-[#a1ddfb] font-bold text-base">{v}</div>
            <div className="text-white/30">{l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DocMockup() {
  return (
    <div className="bg-[#040e22] rounded-xl overflow-hidden text-xs font-mono p-4 select-none">
      <div className="flex items-center gap-1.5 mb-3">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        <span className="ms-2 text-white/20">BainaDocs · Search</span>
      </div>
      <div className="bg-[#265cc0]/10 border border-[#265cc0]/30 rounded-lg px-3 py-2 mb-3 flex items-center gap-2">
        <Search size={11} className="text-white/30" />
        <span className="text-white/60">procurement contracts 2024</span>
      </div>
      <div className="space-y-1.5">
        {['Contract_Supplier_A.pdf', 'Contract_Supplier_B.pdf', 'PO-2024-109.docx'].map(f => (
          <div key={f} className="flex items-center gap-2 text-white/40 hover:text-white/70 cursor-pointer">
            <FileText size={11} /><span>{f}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const SOLUTIONS = [
  { key: 'lims', slug: 'lims', Mockup: LabMockup, color: '#265cc0' },
  { key: 'hms', slug: 'hospital-management', Mockup: HospitalMockup, color: '#3b72d8' },
  { key: 'dms', slug: 'document-management', Mockup: DocMockup, color: '#6094e8' },
]

export default function SolutionsSection() {
  const t = useTranslations('solutions')
  const locale = useLocale()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-28 px-6 bg-white relative overflow-hidden">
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
            transition={{ delay: 0.25 }}
          >
            {t('sub')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOLUTIONS.map((sol, i) => {
            const data = t.raw(`items.${sol.key}`) as {
              title: string; sub: string; desc: string; cta: string
            }
            return (
              <motion.div
                key={sol.key}
                className="glass rounded-2xl p-7 flex flex-col hover:border-[#265cc0]/20 hover:shadow-lg hover:shadow-[#265cc0]/8 transition-all group"
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <div className="mb-5">
                  <div className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: sol.color }}>
                    {data.sub}
                  </div>
                  <h3 className="text-2xl font-bold text-[#0f172a] mb-3">{data.title}</h3>
                  <p className="text-[#64748b] text-sm leading-relaxed">{data.desc}</p>
                </div>

                <div className="flex-1 mb-6 rounded-xl overflow-hidden border border-[#e2e8f0]">
                  <sol.Mockup />
                </div>

                <Link
                  href={`/${locale}/solutions#${sol.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-colors group-hover:gap-3"
                  style={{ color: sol.color }}
                >
                  {data.cta} <ArrowRight size={14} className="arrow-icon transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

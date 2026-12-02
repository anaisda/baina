'use client'
import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { GraduationCap, BookOpen, Users } from 'lucide-react'

const ICONS = { GraduationCap, BookOpen, Users }

export default function ResearchSection() {
  const t = useTranslations('research')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const items = t.raw('items') as Array<{ icon: string; title: string; desc: string }>

  return (
    <section ref={ref} className="py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.span className="badge" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
              {t('badge')}
            </motion.span>
            <motion.h2
              className="text-h2 text-[#0f172a] mt-4 mb-4"
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              animate={inView ? { opacity: 1, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              {t('title')}
            </motion.h2>
            <motion.p
              className="text-[#64748b] leading-relaxed"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.25 }}
            >
              {t('sub')}
            </motion.p>

            {/* AI research visualization */}
            <motion.div
              className="relative mt-10 rounded-2xl overflow-hidden h-52 shadow-lg shadow-[#265cc0]/10"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&q=80&fit=crop&crop=center"
                alt="AI research visualization"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#071433]/30 via-transparent to-[#265cc0]/20" />
            </motion.div>
          </div>

          <div className="space-y-5">
            {items.map((item, i) => {
              const Icon = ICONS[item.icon as keyof typeof ICONS] ?? BookOpen
              return (
                <motion.div
                  key={i}
                  className="flex items-start gap-5 glass rounded-2xl p-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                >
                  <div className="w-11 h-11 rounded-xl bg-[#265cc0]/10 border border-[#265cc0]/20 flex items-center justify-center text-[#265cc0] flex-shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-[#0f172a] font-semibold mb-1">{item.title}</h3>
                    <p className="text-[#64748b] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

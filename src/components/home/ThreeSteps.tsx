'use client'
import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { Search, Compass, Zap } from 'lucide-react'

const STEP_CONFIG = [
  { icon: Search,  accentStart: '#265cc0', accentEnd: '#3b72d8' },
  { icon: Compass, accentStart: '#3b72d8', accentEnd: '#6094e8' },
  { icon: Zap,     accentStart: '#6094e8', accentEnd: '#265cc0' },
]

export default function ThreeSteps() {
  const t = useTranslations('steps')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-32 px-6 bg-white relative overflow-hidden">
      {/* AI background */}
      <div className="absolute inset-0 opacity-[0.10] pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1800&q=80&fit=crop"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(38,92,192,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(38,92,192,0.04) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <motion.span
            className="badge"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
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
            className="text-[#64748b] max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.25 }}
          >
            {t('sub')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Desktop connector */}
          <div className="hidden md:block absolute top-[3.5rem] left-[33%] right-[33%] h-px pointer-events-none z-10">
            <motion.div
              className="h-full"
              style={{ background: 'linear-gradient(90deg, #265cc020, #265cc050, #265cc020)' }}
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 0.8 }}
            />
            <motion.div
              className="circuit-dot absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.2 }}
            />
          </div>

          {STEP_CONFIG.map((cfg, i) => {
            const item = t.raw(`items.${i}`) as {
              num: string; title: string; sub: string; desc: string; tags: string[]
            }
            const Icon = cfg.icon
            return (
              <motion.div
                key={i}
                className="card-glow card-beam card-accent-top relative group cursor-default"
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                <div className="relative p-8 overflow-hidden rounded-2xl">
                  {/* Large dimensional number */}
                  <div className="num-glow absolute -top-4 -end-3 select-none pointer-events-none" aria-hidden="true">
                    {item.num}
                  </div>

                  {/* Icon */}
                  <div className="relative mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center relative z-10"
                      style={{
                        background: `linear-gradient(135deg, ${cfg.accentStart}18, ${cfg.accentEnd}10)`,
                        border: `1px solid ${cfg.accentStart}25`,
                      }}
                    >
                      <Icon size={22} style={{ color: cfg.accentStart }} />
                    </div>
                    <div
                      className="absolute inset-0 w-12 h-12 rounded-xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                      style={{ background: cfg.accentStart }}
                    />
                  </div>

                  <h3 className="text-xl font-bold text-[#0f172a] mb-1">{item.title}</h3>
                  <div className="text-xs font-semibold mb-4 tracking-wide" style={{ color: cfg.accentStart }}>
                    {item.sub}
                  </div>
                  <p className="text-[#64748b] text-sm leading-relaxed mb-5">{item.desc}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full text-[#64748b] group-hover:text-[#265cc0] transition-colors"
                        style={{ border: `1px solid ${cfg.accentStart}20`, background: `${cfg.accentStart}06` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {i === 0 && (
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <div className="rounded-lg px-3 py-2 text-center" style={{ background: 'rgba(38,92,192,0.06)', border: '1px solid rgba(38,92,192,0.15)' }}>
                        <div className="text-[#265cc0] text-xs font-semibold mb-0.5">Business</div>
                        <div className="text-[#94a3b8] text-xs">Users · Cost · Time</div>
                      </div>
                      <div className="rounded-lg px-3 py-2 text-center" style={{ background: 'rgba(15,23,42,0.03)', border: '1px solid rgba(15,23,42,0.08)' }}>
                        <div className="text-[#334155] text-xs font-semibold mb-0.5">Research</div>
                        <div className="text-[#94a3b8] text-xs">Models · Data · Evidence</div>
                      </div>
                    </div>
                  )}

                  <div
                    className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(90deg, transparent, ${cfg.accentEnd}60, transparent)` }}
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

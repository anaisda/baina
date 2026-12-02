'use client'
import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { useInView } from 'framer-motion'

function AnimatedCounter({ target, duration = 1800 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = Math.ceil(target / (duration / 16))
    const timer = setInterval(() => {
      start = Math.min(start + step, target)
      setCount(start)
      if (start >= target) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return <span ref={ref}>{count}</span>
}

const TECHS = [
  'Python', 'PyTorch', 'TensorFlow', 'Next.js', 'React',
  'FastAPI', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS',
  'Azure', 'Hugging Face', 'LangChain', 'Prisma', 'TypeScript',
]

export default function TrustBand() {
  const t = useTranslations('trust')
  const stats = [
    { key: 'companies', value: '20+', num: 20, suffix: '+' },
    { key: 'projects', value: '50+', num: 50, suffix: '+' },
    { key: 'research', value: 'PhD', num: null, suffix: '' },
    { key: 'satisfaction', value: '98%', num: 98, suffix: '%' },
  ]

  return (
    <section className="bg-[#f8fafc] border-y border-[#e2e8f0] py-14">
      <div className="max-w-7xl mx-auto px-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-14">
          {stats.map(s => (
            <div key={s.key} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#0f172a] mb-1 font-jakarta">
                {s.num !== null ? (
                  <>
                    <AnimatedCounter target={s.num} />
                    <span className="text-[#265cc0]">{s.suffix}</span>
                  </>
                ) : (
                  <span className="gradient-text">{s.value}</span>
                )}
              </div>
              <div className="text-[#94a3b8] text-sm">{t(`stats.${s.key}.label`)}</div>
            </div>
          ))}
        </div>

        {/* Tech marquee */}
        <div className="overflow-hidden">
          <p className="text-center text-[#94a3b8] text-xs uppercase tracking-widest mb-6">
            {t('techTitle')}
          </p>
          <div className="flex gap-4 animate-marquee" style={{ whiteSpace: 'nowrap' }}>
            {[...TECHS, ...TECHS].map((tech, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-[#e2e8f0] text-[#64748b] text-sm font-medium flex-shrink-0 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee { animation: none; }
        }
      `}</style>
    </section>
  )
}

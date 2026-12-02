'use client'
import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useTranslations, useLocale } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CtaBand() {
  const t = useTranslations('cta')
  const locale = useLocale()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="py-24 px-6 relative overflow-hidden"
    >
      {/* AI background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1600&q=80&fit=crop"
          alt=""
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(7,20,51,0.82) 0%, rgba(10,31,79,0.76) 50%, rgba(7,20,51,0.82) 100%)' }} />
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[300px] rounded-full bg-[#265cc0]/20 blur-[80px]" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-h2 text-white mb-4"
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={inView ? { opacity: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.9 }}
        >
          {t('title')}
        </motion.h2>
        <motion.p
          className="text-white/50 text-lg mb-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          {t('sub')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35 }}
        >
          <Link
            href={`/${locale}/book`}
            className="btn-primary text-lg px-9 py-4 shadow-2xl shadow-[#265cc0]/40"
          >
            {t('button')}
            <ArrowRight size={18} className="arrow-icon" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

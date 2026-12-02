'use client'
import { useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

// True equirectangular projection on 1800×900 SVG: x=(lon+180)/360*100, y=(90-lat)/180*100
const LOCATIONS = [
  { name: 'Algeria',  city: 'Algiers',   isHQ: true,  x: 50.85, y: 29.58, nameAr: 'الجزائر',    nameFr: 'Algérie' },
  { name: 'France',   city: 'Paris',     isHQ: false, x: 50.65, y: 22.86, nameAr: 'فرنسا',       nameFr: 'France' },
  { name: 'Sweden',   city: 'Stockholm', isHQ: false, x: 55.02, y: 17.04, nameAr: 'السويد',      nameFr: 'Suède' },
  { name: 'Egypt',    city: 'Cairo',     isHQ: false, x: 58.68, y: 33.31, nameAr: 'مصر',         nameFr: 'Égypte' },
  { name: 'UAE',      city: 'Dubai',     isHQ: false, x: 65.35, y: 36.00, nameAr: 'الإمارات',    nameFr: 'Émirats' },
]

const AR_NAMES: Record<string, string> = {
  Algeria: 'الجزائر', France: 'فرنسا', Sweden: 'السويد', Egypt: 'مصر', UAE: 'الإمارات',
}
const FR_NAMES: Record<string, string> = {
  Algeria: 'Algérie', France: 'France', Sweden: 'Suède', Egypt: 'Égypte', UAE: 'Émirats arabes unis',
}

export default function MapSection() {
  const t = useTranslations('map')
  const locale = useLocale()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  function localName(loc: (typeof LOCATIONS)[0]) {
    if (locale === 'ar') return AR_NAMES[loc.name] ?? loc.name
    if (locale === 'fr') return FR_NAMES[loc.name] ?? loc.name
    return loc.name
  }

  const algiers = LOCATIONS[0]

  return (
    <section ref={ref} className="py-28 px-6 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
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
            className="text-[#64748b] max-w-lg mx-auto"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.25 }}
          >
            {t('sub')}
          </motion.p>
        </div>

        {/* Map card */}
        <motion.div
          className="relative rounded-2xl overflow-hidden border border-[#e2e8f0] shadow-lg shadow-[#265cc0]/5 mb-10"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="relative w-full" style={{ paddingBottom: '50%' }}>
            {/* World map — 1800×900 true equirectangular SVG */}
            <Image
              src="/world-map.svg"
              alt="World map showing Baina client locations"
              fill
              className="object-fill"
              style={{ opacity: 0.9 }}
              sizes="100vw"
            />

            {/* Subtle overlay */}
            <div className="absolute inset-0 bg-[#f8fafc]/5" />

            {/* SVG overlay — connection lines from Algiers */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {LOCATIONS.slice(1).map((loc, i) => (
                <motion.line
                  key={loc.name}
                  x1={algiers.x}
                  y1={algiers.y}
                  x2={loc.x}
                  y2={loc.y}
                  stroke="#265cc0"
                  strokeOpacity="0.35"
                  strokeWidth="0.25"
                  strokeDasharray="0.8 0.8"
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  initial={{ pathLength: 0, opacity: 0 } as any}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  animate={inView ? { pathLength: 1, opacity: 1 } as any : {}}
                  transition={{ duration: 1.4, delay: 0.7 + i * 0.15, ease: 'easeOut' }}
                />
              ))}
            </svg>

            {/* Pin markers */}
            {LOCATIONS.map((loc, i) => (
              <motion.div
                key={loc.name}
                className="absolute -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.1, type: 'spring', stiffness: 300 }}
              >
                {/* Pulse ring (HQ only) */}
                {loc.isHQ && (
                  <span className="absolute inset-0 rounded-full animate-ping" style={{ background: '#265cc0', opacity: 0.2, width: 20, height: 20, top: -4, left: -4 }} />
                )}
                {/* Pin dot */}
                <div
                  className="relative z-10 rounded-full border-2 border-white shadow-md cursor-default"
                  style={{
                    width: loc.isHQ ? 14 : 10,
                    height: loc.isHQ ? 14 : 10,
                    background: loc.isHQ ? '#265cc0' : '#3b72d8',
                    boxShadow: `0 2px 8px ${loc.isHQ ? 'rgba(38,92,192,0.5)' : 'rgba(59,114,216,0.3)'}`,
                  }}
                />
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                  <div className="bg-[#0f172a] text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
                    <div>{localName(loc)}</div>
                    <div className="text-white/50 font-normal">{loc.city}</div>
                    {loc.isHQ && <div className="text-[#a1ddfb] text-[10px] mt-0.5">Headquarters</div>}
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#0f172a]" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Country pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {LOCATIONS.map((loc, i) => (
            <motion.div
              key={loc.name}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#e2e8f0] bg-white text-sm shadow-sm"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.07 }}
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: loc.isHQ ? '#265cc0' : '#3b72d8' }}
              />
              <span className="text-[#334155] font-medium">{localName(loc)}</span>
              {loc.isHQ && <span className="text-[#265cc0] text-xs font-semibold">(HQ)</span>}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          <Link href={`/${locale}/contact`} className="btn-primary">
            {t('cta')}
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { ArrowRight, ChevronDown } from 'lucide-react'

export default function Hero() {
  const t = useTranslations('hero')
  const locale = useLocale()
  const isAr = locale === 'ar'

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Wallpaper background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          priority
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Gradient overlays — text side darker, face side visible */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: isAr
            ? 'linear-gradient(to left, rgba(4,14,34,0.97) 0%, rgba(4,14,34,0.88) 35%, rgba(4,14,34,0.55) 60%, rgba(4,14,34,0.1) 100%)'
            : 'linear-gradient(to right, rgba(4,14,34,0.97) 0%, rgba(4,14,34,0.88) 35%, rgba(4,14,34,0.55) 60%, rgba(4,14,34,0.1) 100%)',
        }}
      />
      {/* Bottom fade to white (smooth dark-hero → light-body transition) */}
      <div className="absolute bottom-0 left-0 right-0 h-48 z-[2] bg-gradient-to-t from-white via-white/60 to-transparent" />

      {/* Content */}
      <div
        className="relative z-[3] w-full max-w-7xl mx-auto px-6 py-32 flex flex-col justify-center"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        <div className={`max-w-2xl ${isAr ? 'ms-auto' : ''}`}>
          {/* Headline */}
          <h1
            className="text-display text-white mb-6 leading-none animate-focus-in"
            style={{ animationDelay: '0.25s', textShadow: '0 2px 40px rgba(0,0,0,0.5)' }}
          >
            {t('headline')}
          </h1>

          {/* Sub */}
          <p
            className="text-lg md:text-xl text-white/65 leading-relaxed mb-10 animate-focus-in"
            style={{ animationDelay: '0.45s' }}
          >
            {t('sub')}
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row items-start gap-3 animate-focus-in"
            style={{ animationDelay: '0.6s' }}
          >
            <Link
              href={`/${locale}/book`}
              className="btn-primary text-base px-8 py-4 shadow-2xl shadow-[#265cc0]/40 hover:shadow-[#265cc0]/60 transition-shadow"
            >
              {t('cta1')}
              <ArrowRight size={16} className="arrow-icon" />
            </Link>
            <Link href={`/${locale}/services`} className="text-base px-8 py-4 inline-flex items-center gap-2 font-semibold rounded-[0.625rem] border border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all">
              {t('cta2')}
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[4] flex flex-col items-center gap-1.5 animate-focus-in"
        style={{ animationDelay: '1.2s' }}
      >
        <span className="text-white/30 text-xs tracking-[0.2em] uppercase">{t('scroll')}</span>
        <ChevronDown size={16} className="text-white/30 animate-bounce" />
      </div>
    </section>
  )
}

'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, ChevronDown, Globe, FlaskConical, Building2, FileText, Bot, Microscope, BrainCircuit, Code2, GraduationCap, Database, AudioLines } from 'lucide-react'
import { cn } from '@/lib/cn'
import LogoFull from '@/components/icons/LogoFull'
import LogoMark from '@/components/icons/LogoMark'

const SERVICES = [
  { key: 'lims',      slug: 'lims',                Icon: FlaskConical  },
  { key: 'hms',       slug: 'hospital-management', Icon: Building2     },
  { key: 'dms',       slug: 'document-management', Icon: FileText      },
  { key: 'agents',    slug: 'automation-agents',   Icon: Bot           },
  { key: 'rnd',       slug: 'rnd-service',         Icon: Microscope    },
  { key: 'consulting',slug: 'consulting',           Icon: BrainCircuit  },
  { key: 'dev',       slug: 'software-development',Icon: Code2         },
  { key: 'training',  slug: 'ai-training',         Icon: GraduationCap },
  { key: 'data',      slug: 'data-services',       Icon: Database      },
  { key: 'speech',    slug: 'arabic-speech',       Icon: AudioLines    },
]

export default function Header() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const isAr = locale === 'ar'

  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const megaRef = useRef<HTMLDivElement>(null)
  const [hoveredService, setHoveredService] = useState(SERVICES[0].key)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  function switchLocale(next: string) {
    // Replace current locale prefix with new one
    const stripped = pathname.replace(/^\/(en|fr|ar)/, '')
    router.push(`/${next}${stripped || '/'}`)
  }

  const navLinks = [
    { label: t('solutions'), href: `/${locale}/solutions` },
    { label: t('industries'), href: `/${locale}/industries` },
    { label: t('data'), href: `/${locale}/data` },
    { label: t('insights'), href: `/${locale}/insights` },
    { label: t('about'), href: `/${locale}/about` },
    { label: t('contact'), href: `/${locale}/contact` },
  ]

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-[1000] transition-all duration-300',
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-[#e2e8f0] shadow-sm'
            : 'bg-black/30 backdrop-blur-md'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex-shrink-0 flex items-center gap-2">
            <LogoFull white={!scrolled} height={30} />
            {isAr && (
              <span className={cn('text-sm font-cairo ms-1', scrolled ? 'text-[#64748b]' : 'text-white/60')}>بيّنة</span>
            )}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" dir={isAr ? 'rtl' : 'ltr'}>
            {/* Services mega-menu trigger */}
            <div
              className="relative"
              ref={megaRef}
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                className={cn(
                  'flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  megaOpen
                    ? (scrolled ? 'text-[#265cc0] bg-[#265cc0]/8' : 'text-white bg-white/10')
                    : (scrolled ? 'text-[#334155] hover:text-[#0f172a] hover:bg-[#f1f5f9]' : 'text-white/80 hover:text-white hover:bg-white/8')
                )}
              >
                {t('services')}
                <ChevronDown
                  size={14}
                  className={cn('transition-transform duration-200', megaOpen && 'rotate-180')}
                />
              </button>

              {/* Mega menu panel */}
              {megaOpen && (
                <div
                  className="absolute start-0 top-full pt-2"
                  style={{ width: 580 }}
                >
                  <div className="bg-white rounded-2xl shadow-xl shadow-black/10 p-5 border border-[#e2e8f0]">
                    <div className="grid grid-cols-2 gap-1">
                      {/* Left column — service list */}
                      <div className="space-y-0.5">
                        {SERVICES.map(s => {
                          const SIcon = s.Icon
                          return (
                            <Link
                              key={s.key}
                              href={`/${locale}/services/${s.slug}`}
                              className={cn(
                                'flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all',
                                hoveredService === s.key
                                  ? 'bg-[#265cc0]/10 text-[#265cc0]'
                                  : 'text-[#64748b] hover:text-[#0f172a] hover:bg-[#f8fafc]'
                              )}
                              onMouseEnter={() => setHoveredService(s.key)}
                            >
                              <SIcon size={15} className="flex-shrink-0 opacity-70" />
                              <span className="font-medium">{t(`megaMenu.categories.${s.key}`)}</span>
                            </Link>
                          )
                        })}
                      </div>
                      {/* Right column — description */}
                      <div className="ps-3 border-s border-[#f1f5f9]">
                        {SERVICES.filter(s => s.key === hoveredService).map(s => {
                          const SIcon = s.Icon
                          return (
                          <div key={s.key} className="pt-1">
                            <div className="w-10 h-10 rounded-xl bg-[#265cc0]/10 border border-[#265cc0]/20 flex items-center justify-center text-[#265cc0] mb-3"><SIcon size={20} /></div>
                            <div className="text-sm font-semibold text-[#0f172a] mb-1.5">
                              {t(`megaMenu.categories.${s.key}`)}
                            </div>
                            <Link
                              href={`/${locale}/services/${s.slug}`}
                              className="inline-flex items-center gap-1 text-xs text-[#265cc0] hover:underline mt-3"
                            >
                              {t('megaMenu.viewAll')} →
                            </Link>
                          </div>
                        )})}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navLinks.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  pathname === l.href || pathname.startsWith(l.href + '/')
                    ? scrolled ? 'text-[#265cc0] bg-[#265cc0]/8' : 'text-white bg-white/10'
                    : scrolled ? 'text-[#334155] hover:text-[#0f172a] hover:bg-[#f1f5f9]' : 'text-white/80 hover:text-white hover:bg-white/8'
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right: lang switcher + CTA + mobile */}
          <div className="flex items-center gap-2">
            {/* Lang switcher */}
            <div className={cn('hidden md:flex items-center gap-0.5 rounded-lg p-0.5', scrolled ? 'bg-[#f1f5f9]' : 'bg-white/10')}>
              {(['en', 'fr', 'ar'] as const).map(lang => (
                <button
                  key={lang}
                  onClick={() => switchLocale(lang)}
                  className={cn(
                    'px-2 py-1 rounded-md text-xs font-semibold transition-all',
                    locale === lang
                      ? 'bg-[#265cc0] text-white shadow-sm'
                      : scrolled ? 'text-[#64748b] hover:text-[#0f172a]' : 'text-white/60 hover:text-white'
                  )}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Book CTA */}
            <Link
              href={`/${locale}/book`}
              className="hidden md:inline-flex btn-primary text-sm py-2 px-4"
            >
              {t('book')}
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(v => !v)}
              className={cn('lg:hidden p-2 rounded-lg transition-colors', scrolled ? 'text-[#334155] hover:text-[#0f172a] hover:bg-[#f1f5f9]' : 'text-white/80 hover:text-white hover:bg-white/8')}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[999] bg-white/98 backdrop-blur-xl pt-20 px-4 overflow-y-auto border-t border-[#e2e8f0]"
          dir={isAr ? 'rtl' : 'ltr'}
        >
          <div className="space-y-1 pb-8">
            <div className="text-xs font-semibold text-white/30 uppercase tracking-widest px-3 py-2 mb-1">
              {t('megaMenu.servicesTitle')}
            </div>
            {SERVICES.map(s => {
              const MIcon = s.Icon
              return (
                <Link
                  key={s.key}
                  href={`/${locale}/services/${s.slug}`}
                  className="flex items-center gap-3 px-3 py-3 rounded-xl text-[#334155] hover:text-[#0f172a] hover:bg-[#f8fafc] transition-colors"
                >
                  <MIcon size={15} className="opacity-60 flex-shrink-0" />
                  <span className="font-medium">{t(`megaMenu.categories.${s.key}`)}</span>
                </Link>
              )
            })}
            <div className="border-t border-[#f1f5f9] mt-4 pt-4 space-y-1">
              {navLinks.map(l => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block px-3 py-3 rounded-xl text-[#334155] hover:text-[#0f172a] hover:bg-[#f8fafc] transition-colors font-medium"
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="pt-4 flex items-center gap-2">
              {(['en', 'fr', 'ar'] as const).map(lang => (
                <button
                  key={lang}
                  onClick={() => switchLocale(lang)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-semibold transition-all',
                    locale === lang
                      ? 'bg-[#265cc0] text-white'
                      : 'bg-[#f1f5f9] text-[#64748b] hover:text-[#0f172a]'
                  )}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <Link href={`/${locale}/book`} className="btn-primary w-full justify-center mt-4">
              {t('book')}
            </Link>
          </div>
        </div>
      )}
    </>
  )
}

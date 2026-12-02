import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import LogoFull from '@/components/icons/LogoFull'
import { Mail, MapPin, Linkedin } from 'lucide-react'

const SERVICES = [
  { key: 'lims', slug: 'lims' },
  { key: 'hms', slug: 'hospital-management' },
  { key: 'dms', slug: 'document-management' },
  { key: 'agents', slug: 'automation-agents' },
  { key: 'consulting', slug: 'consulting' },
  { key: 'dev', slug: 'software-development' },
  { key: 'speech', slug: 'arabic-speech' },
]

export default function Footer() {
  const t = useTranslations('footer')
  const tn = useTranslations('nav')
  const locale = useLocale()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#040e22] border-t border-white/[0.06] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <LogoFull white height={28} className="mb-4" />
            <p className="text-white/40 text-sm leading-relaxed mb-5 max-w-xs">
              {t('tagline')}
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/35 text-xs">
                <MapPin size={12} />
                <span>{t('address')}</span>
              </div>
              <div className="flex items-center gap-2 text-white/35 text-xs">
                <Mail size={12} />
                <a href={`mailto:${t('email')}`} className="hover:text-white/60 transition-colors">
                  {t('email')}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all"
              >
                <Linkedin size={14} />
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
              {t('sections.company')}
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: t('links.about'), href: `/${locale}/about` },
                { label: tn('insights'), href: `/${locale}/insights` },
                { label: tn('contact'), href: `/${locale}/contact` },
                { label: tn('book'), href: `/${locale}/book` },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/35 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
              {t('sections.services')}
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map(s => (
                <li key={s.key}>
                  <Link
                    href={`/${locale}/services/${s.slug}`}
                    className="text-sm text-white/35 hover:text-white transition-colors"
                  >
                    {tn(`megaMenu.categories.${s.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
              {t('sections.legal')}
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: t('links.privacy'), href: `/${locale}/legal/privacy` },
                { label: t('links.terms'), href: `/${locale}/legal/terms` },
                { label: t('links.cookies'), href: `/${locale}/legal/cookies` },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/35 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs">© {year} Baina. {t('rights')}</p>
          <p className="text-white/25 text-xs">{t('madeIn')}</p>
        </div>
      </div>
    </footer>
  )
}

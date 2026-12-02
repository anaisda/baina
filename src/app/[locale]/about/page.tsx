import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations('about')
  const values = t.raw('values') as Array<{ title: string; desc: string }>

  return (
    <div className="min-h-screen bg-white">
      {/* Hero header */}
      <div className="relative pt-32 pb-24 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #EEF4FF 60%, #e8edf8 100%)' }}>
        {/* Background image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1600&q=80&fit=crop"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.13] pointer-events-none"
        />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(38,92,192,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(38,92,192,0.07) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="badge mb-5 inline-block">{t('badge')}</span>
          <h1 className="text-h1 text-[#0f172a] mb-5">{t('title')}</h1>
          <p className="text-[#64748b] text-xl leading-relaxed max-w-2xl mx-auto">{t('sub')}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">
        {/* Founder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            {/* Photo */}
            <div className="relative w-52 h-52 rounded-2xl overflow-hidden mb-6 shadow-xl shadow-[#265cc0]/15 ring-4 ring-white">
              <Image
                src="/anais.jpg"
                alt="Anaïs Daoud — Founder & CEO"
                fill
                className="object-cover object-top"
                sizes="208px"
                priority
              />
            </div>

            <div className="text-[#265cc0] text-sm font-semibold tracking-wide uppercase mb-1">{t('founderTitle')}</div>
            <h2 className="text-3xl font-bold text-[#0f172a] mb-3">{t('founderName')}</h2>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/ana%C3%AFs-daoud-3615b6245"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0077b5] hover:text-[#005885] transition-colors mb-6 group"
            >
              <span className="w-7 h-7 rounded-lg bg-[#0077b5] flex items-center justify-center text-white group-hover:bg-[#005885] transition-colors">
                <LinkedInIcon />
              </span>
              Connect on LinkedIn
            </a>

            <p className="text-[#64748b] leading-relaxed">{t('founderBio')}</p>
          </div>

          {/* Philosophy */}
          <div className="glass rounded-2xl p-8">
            <h3 className="text-xl font-bold text-[#0f172a] mb-4">{t('philosophy.title')}</h3>
            <p className="text-[#475569] leading-relaxed italic">{t('philosophy.text')}</p>
          </div>
        </div>

        {/* Values */}
        <div>
          <h2 className="text-h3 text-[#0f172a] mb-8">Our values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <div key={i} className="glass rounded-2xl p-7">
                <div className="text-2xl font-black text-[#265cc0]/30 mb-3">0{i + 1}</div>
                <h3 className="text-[#0f172a] font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-[#64748b] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-8">
          <Link href={`/${locale}/book`} className="btn-primary text-lg px-8 py-4">
            Work with us <ArrowRight size={16} className="arrow-icon" />
          </Link>
        </div>
      </div>
    </div>
  )
}

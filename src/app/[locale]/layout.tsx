import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Plus_Jakarta_Sans, Cairo } from 'next/font/google'
import { routing } from '@/i18n/routing'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import LenisProvider from '@/components/layout/LenisProvider'
import CookieBanner from '@/components/ui/CookieBanner'
import WhatsAppBubble from '@/components/ui/WhatsAppBubble'
import { Toaster } from 'react-hot-toast'
import '../globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

export async function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!routing.locales.includes(locale as 'en' | 'fr' | 'ar')) return {}
  const messages = (await import(`@/messages/${locale}.json`)).default as {
    meta: { siteName: string; siteDesc: string; og: { title: string; desc: string } }
  }
  const { meta } = messages
  const url = process.env.NEXT_PUBLIC_SITE_URL || 'https://baina-three.vercel.app'

  return {
    title: { default: meta.og.title, template: `%s — ${meta.siteName}` },
    description: meta.siteDesc,
    metadataBase: new URL(url),
    openGraph: {
      title: meta.og.title,
      description: meta.og.desc,
      siteName: meta.siteName,
      locale,
      type: 'website',
    },
    alternates: {
      canonical: `${url}/${locale}`,
      languages: {
        en: `${url}/en`,
        fr: `${url}/fr`,
        ar: `${url}/ar`,
      },
    },
    robots: { index: true, follow: true },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!routing.locales.includes(locale as 'en' | 'fr' | 'ar')) notFound()

  const messages = await getMessages()
  const isAr = locale === 'ar'

  return (
    <html
      lang={locale}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`${jakarta.variable} ${cairo.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* JSON-LD Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Baina',
              alternateName: 'بيّنة',
              description: 'AI and software company based in Algeria.',
              url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://baina.dz',
              email: 'contact@baina-ai.com',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Algiers',
                addressCountry: 'DZ',
              },
              founder: {
                '@type': 'Person',
                name: 'Anais Daoud',
                jobTitle: 'CEO & AI Researcher',
              },
              serviceType: ['AI Consulting', 'LIMS', 'Hospital Management', 'Document Management', 'AI Development'],
            }),
          }}
        />
        <NextIntlClientProvider messages={messages} locale={locale}>
          <LenisProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <CookieBanner />
            <WhatsAppBubble />
            <Toaster
              position="bottom-center"
              toastOptions={{
                style: {
                  background: '#0a1f4f',
                  color: '#f4f8fd',
                  border: '1px solid rgba(161,221,251,0.15)',
                  borderRadius: '12px',
                },
              }}
            />
          </LenisProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}

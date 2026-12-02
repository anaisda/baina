import { getTranslations } from 'next-intl/server'

export default async function CookiesPage() {
  const t = await getTranslations('legal.cookies')
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <span className="badge mb-5 inline-block">{t('title')}</span>
        <h1 className="text-h1 text-[#0f172a] mb-4">{t('title')}</h1>
        <p className="text-[#94a3b8] text-sm mb-10">{t('lastUpdated')}: November 2025</p>
        <div className="prose prose-invert max-w-none space-y-6 text-[#475569] leading-relaxed">
          <p>This Cookie Policy explains how Baina uses cookies and similar tracking technologies on our website.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">1. Essential cookies</h2>
          <p>These are required for the website to function properly (e.g., session management). They cannot be disabled.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">2. Analytics cookies</h2>
          <p>We use anonymous analytics to understand how visitors use our website. These are only set with your consent.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">3. Managing cookies</h2>
          <p>You can control cookies through your browser settings or via our cookie consent banner. Disabling non-essential cookies will not affect core functionality.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">4. Contact</h2>
          <p>Baina · Algiers, Algeria · contact@baina-ai.com</p>
        </div>
      </div>
    </div>
  )
}

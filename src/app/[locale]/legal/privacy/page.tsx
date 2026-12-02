import { getTranslations } from 'next-intl/server'

export default async function PrivacyPage() {
  const t = await getTranslations('legal.privacy')
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <span className="badge mb-5 inline-block">{t('title')}</span>
        <h1 className="text-h1 text-[#0f172a] mb-4">{t('title')}</h1>
        <p className="text-[#94a3b8] text-sm mb-10">{t('lastUpdated')}: November 2025</p>
        <div className="prose prose-invert max-w-none space-y-6 text-[#475569] leading-relaxed">
          <p>This Privacy Policy explains how Baina ("we", "us", "our") collects, uses, and protects your personal data when you use our website and services.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">1. Data we collect</h2>
          <p>We collect information you provide directly (name, email, phone, company) when you fill in our contact or booking forms. We also collect standard server logs (IP address, browser type, page views).</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">2. How we use it</h2>
          <p>We use your data to respond to your enquiries, confirm bookings, send you information you requested, and improve our services. We do not sell personal data to third parties.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">3. Data retention</h2>
          <p>We retain contact and booking data for up to 36 months or until you request deletion, whichever comes first.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">4. Your rights</h2>
          <p>You may request access, rectification or deletion of your personal data at any time by emailing <a href="mailto:contact@baina-ai.com" className="text-[#265cc0] hover:underline">contact@baina-ai.com</a>.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">5. Contact</h2>
          <p>Baina · Algiers, Algeria · contact@baina-ai.com</p>
        </div>
      </div>
    </div>
  )
}

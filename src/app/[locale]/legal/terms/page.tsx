import { getTranslations } from 'next-intl/server'

export default async function TermsPage() {
  const t = await getTranslations('legal.terms')
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <span className="badge mb-5 inline-block">{t('title')}</span>
        <h1 className="text-h1 text-[#0f172a] mb-4">{t('title')}</h1>
        <p className="text-[#94a3b8] text-sm mb-10">{t('lastUpdated')}: November 2025</p>
        <div className="prose prose-invert max-w-none space-y-6 text-[#475569] leading-relaxed">
          <p>By accessing or using the Baina website and services, you agree to be bound by these Terms of Service.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">1. Services</h2>
          <p>Baina provides AI consulting, software development, and related professional services. All engagements are governed by a separate service agreement.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">2. Use of the website</h2>
          <p>You may use this website for lawful purposes only. You may not use it in any way that breaches applicable laws, infringes on intellectual property rights, or transmits harmful material.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">3. Intellectual property</h2>
          <p>All content on this website (text, graphics, logos, code) is the property of Baina and is protected by applicable copyright and intellectual property laws.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">4. Limitation of liability</h2>
          <p>Baina shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website or our services.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">5. Governing law</h2>
          <p>These terms are governed by the laws of Algeria. Any disputes shall be subject to the jurisdiction of Algerian courts.</p>
          <h2 className="text-xl font-bold text-[#0f172a] mt-8 mb-3">6. Contact</h2>
          <p>Baina · Algiers, Algeria · contact@baina-ai.com</p>
        </div>
      </div>
    </div>
  )
}

'use client'
import { useState, useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Sparkles, ArrowRight, Send } from 'lucide-react'

function matchService(problem: string): { service: string; slug: string; why: string } {
  const p = problem.toLowerCase()
  if (p.includes('lab') || p.includes('sample') || p.includes('lims') || p.includes('test') || p.includes('analysi'))
    return { service: 'LIMS', slug: 'lims', why: 'Your problem describes laboratory data management — our LIMS solution handles sample tracking, results and compliance end to end.' }
  if (p.includes('hospital') || p.includes('patient') || p.includes('clinic') || p.includes('medical') || p.includes('doctor'))
    return { service: 'Hospital Management System', slug: 'hospital-management', why: 'Your problem is in healthcare operations. BainaHealth covers patient records, appointments, lab and billing in one system.' }
  if (p.includes('document') || p.includes('paper') || p.includes('archive') || p.includes('contract') || p.includes('file'))
    return { service: 'Document Management System', slug: 'document-management', why: 'You need to digitize and manage documents. BainaDocs turns paper-heavy workflows into searchable, compliant digital operations.' }
  if (p.includes('email') || p.includes('automat') || p.includes('repetitiv') || p.includes('manual'))
    return { service: 'AI Automation Agents', slug: 'automation-agents', why: 'Your problem involves repetitive manual work. Our automation agents handle email, content and workflows automatically.' }
  if (p.includes('voice') || p.includes('speech') || p.includes('arabic') || p.includes('dialect') || p.includes('darija'))
    return { service: 'Arabic Speech AI', slug: 'arabic-speech', why: 'You need Arabic-dialect voice technology. We build TTS and STT for Algerian Darija and other dialects.' }
  if (p.includes('data') || p.includes('dashboard') || p.includes('report') || p.includes('analytics'))
    return { service: 'Data Services', slug: 'data-services', why: 'Your problem is data-driven. We build pipelines, warehouses and dashboards that turn raw data into decisions.' }
  if (p.includes('research') || p.includes('phd') || p.includes('publish') || p.includes('paper') || p.includes('model'))
    return { service: 'R&D as a Service', slug: 'rnd-service', why: 'You need research expertise. Our PhD-level team works as your outsourced R&D department.' }
  if (p.includes('train') || p.includes('workshop') || p.includes('team') || p.includes('learn'))
    return { service: 'AI Training', slug: 'ai-training', why: 'You want to upskill your team. We design and deliver hands-on AI workshops for every level.' }
  return { service: 'AI Consulting', slug: 'consulting', why: 'Based on your description, we recommend starting with a consulting session to map the problem and design the right solution.' }
}

export default function ClarityEngine() {
  const t = useTranslations('clarity')
  const locale = useLocale()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [input, setInput] = useState('')
  const [result, setResult] = useState<{ service: string; slug: string; why: string } | null>(null)
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [saved, setSaved] = useState(false)
  const suggestions = t.raw('suggestions') as string[]

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    setResult(matchService(input))
    setLoading(false)
  }

  async function saveLead() {
    if (!name || !email) return
    await fetch('/api/clarity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ problem: input, matchedService: result?.service, name, email, locale }),
    })
    setSaved(true)
  }

  return (
    <section ref={ref} className="py-28 px-6 relative overflow-hidden bg-[#EEF4FF]">
      {/* AI neural network background */}
      <div className="absolute inset-0 opacity-[0.18]">
        <Image
          src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1800&q=80&fit=crop"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#265cc0 1px, transparent 1px), linear-gradient(90deg, #265cc0 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <motion.span className="badge" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
            <Sparkles size={12} /> {t('badge')}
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
            className="text-[#64748b]"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            {t('sub')}
          </motion.p>
        </div>

        <motion.div
          className="glass rounded-2xl p-8"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {!result ? (
            <>
              <form onSubmit={handleSubmit} className="mb-6">
                <textarea
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder={t('placeholder')}
                  rows={3}
                  className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] placeholder-[#94a3b8] text-sm resize-none focus:outline-none focus:border-[#265cc0]/50 transition-colors mb-3"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? t('submitting') : t('submit')}
                  <Sparkles size={14} />
                </button>
              </form>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setInput(s)}
                    className="text-xs px-3 py-1.5 rounded-full border border-[#e2e8f0] text-[#64748b] hover:text-[#265cc0] hover:border-[#265cc0]/30 transition-all bg-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center gap-2 text-[#265cc0] text-sm font-semibold mb-3">
                <Sparkles size={14} />
                {t('resultTitle')}
              </div>

              <div className="bg-[#EEF4FF] border border-[#265cc0]/20 rounded-xl p-5 mb-5">
                <h3 className="text-lg font-bold text-[#0f172a] mb-2">{result.service}</h3>
                <p className="text-[#475569] text-sm">{result.why}</p>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                <Link href={`/${locale}/book`} className="btn-primary text-sm py-2.5 px-5">
                  {t('bookCta')} <ArrowRight size={14} className="arrow-icon" />
                </Link>
                <Link href={`/${locale}/services/${result.slug}`} className="btn-outline text-sm py-2.5 px-5">
                  Learn about {result.service}
                </Link>
              </div>

              {!saved ? (
                <div className="border-t border-[#f1f5f9] pt-5">
                  <p className="text-sm text-[#64748b] mb-3">{t('savePrompt')}</p>
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <input
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder={t('namePlaceholder')}
                      className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg px-3 py-2 text-[#0f172a] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#265cc0]/50"
                    />
                    <input
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder={t('emailPlaceholder')}
                      type="email"
                      className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg px-3 py-2 text-[#0f172a] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#265cc0]/50"
                    />
                  </div>
                  <button
                    onClick={saveLead}
                    disabled={!name || !email}
                    className="btn-outline text-sm py-2 px-5 disabled:opacity-40"
                  >
                    <Send size={13} /> {t('saveCta')}
                  </button>
                </div>
              ) : (
                <p className="text-[#265cc0] text-sm font-medium mt-3">{t('saved')}</p>
              )}

              <button
                onClick={() => { setResult(null); setInput(''); setName(''); setEmail(''); setSaved(false) }}
                className="mt-4 text-xs text-[#94a3b8] hover:text-[#64748b] transition-colors"
              >
                ← Try another problem
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

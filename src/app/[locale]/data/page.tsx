'use client'
import { useTranslations, useLocale } from 'next-intl'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { Database, ArrowRight, Shield, CheckCircle } from 'lucide-react'

const SAMPLE_DATASETS = [
  {
    id: '1',
    name: 'Algerian Darija Speech Corpus v1',
    language: 'Arabic (Algerian Darija)',
    size: '120h audio',
    license: 'Commercial license available',
    tags: ['Speech', 'TTS', 'STT', 'Darija'],
    desc: 'High-quality transcribed speech recordings in Algerian Darija, covering various speakers, ages and topics.',
    status: 'available',
  },
  {
    id: '2',
    name: 'Medical Text in Algerian French',
    language: 'French (Algeria)',
    size: '50K documents',
    license: 'Research license',
    tags: ['Medical', 'NLP', 'French'],
    desc: 'Anonymized medical records and clinical notes in Algerian French, suitable for NLP model training.',
    status: 'request_only',
  },
  {
    id: '3',
    name: 'Industrial Quality Control Images',
    language: 'Multi-language labels',
    size: '200K images',
    license: 'Commercial license available',
    tags: ['Computer Vision', 'Manufacturing', 'QC'],
    desc: 'Annotated images of manufacturing defects across multiple product categories.',
    status: 'available',
  },
]

export default function DataPage() {
  const t = useTranslations('data')
  const locale = useLocale()
  const [success, setSuccess] = useState(false)

  const schema = z.object({
    name: z.string().min(1, 'Name required'),
    email: z.string().email('Invalid email'),
    organization: z.string().optional(),
    purpose: z.string().min(10, 'Please describe your use case (min 10 chars)'),
    datasetId: z.string().optional(),
  })

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(data: z.infer<typeof schema>) {
    await fetch('/api/dataset-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, locale }),
    })
    setSuccess(true)
    reset()
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #EEF4FF 60%, #e8edf8 100%)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80&fit=crop" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.13] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(38,92,192,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(38,92,192,0.07) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="badge mb-5 inline-block">{t('badge')}</span>
          <h1 className="text-h1 text-[#0f172a] mb-4">{t('title')}</h1>
          <p className="text-[#64748b] text-lg">{t('sub')}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-14">
        {/* Ethics notice */}
        <div className="flex items-start gap-4 glass rounded-xl p-5">
          <Shield className="text-[#265cc0] flex-shrink-0 mt-0.5" size={20} />
          <p className="text-[#64748b] text-sm leading-relaxed">{t('ethics')}</p>
        </div>

        {/* Dataset catalog */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SAMPLE_DATASETS.map(ds => (
            <div key={ds.id} className="glass rounded-2xl p-6 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <Database className="text-[#265cc0]" size={20} />
                <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                  ds.status === 'available'
                    ? 'bg-green-500/15 text-green-400 border border-green-500/25'
                    : 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/25'
                }`}>
                  {ds.status === 'available' ? 'Available' : 'Request only'}
                </span>
              </div>
              <h3 className="text-[#0f172a] font-bold mb-2">{ds.name}</h3>
              <p className="text-[#64748b] text-sm leading-relaxed mb-4 flex-1">{ds.desc}</p>
              <div className="space-y-1.5 text-xs text-[#94a3b8] mb-4">
                <div>Language: {ds.language}</div>
                <div>Size: {ds.size}</div>
                <div>License: {ds.license}</div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ds.tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full border border-[#f1f5f9] text-[#94a3b8]">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Request form */}
        <div className="max-w-xl mx-auto">
          <h2 className="text-h3 text-[#0f172a] mb-2 text-center">{t('requestTitle')}</h2>
          <p className="text-[#94a3b8] text-sm text-center mb-7">{t('requestSub')}</p>

          {success ? (
            <div className="glass rounded-2xl p-10 text-center">
              <CheckCircle className="text-green-400 mx-auto mb-4" size={36} />
              <p className="text-[#0f172a]">{t('requestForm.success')}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-2xl p-7 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#64748b] mb-1.5 uppercase tracking-wide">{t('requestForm.name')}</label>
                  <input {...register('name')} className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors" />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#64748b] mb-1.5 uppercase tracking-wide">{t('requestForm.email')}</label>
                  <input {...register('email')} type="email" className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors" />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748b] mb-1.5 uppercase tracking-wide">{t('requestForm.organization')}</label>
                <input {...register('organization')} className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748b] mb-1.5 uppercase tracking-wide">{t('requestForm.purpose')}</label>
                <textarea {...register('purpose')} rows={3} className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors resize-none" />
                {errors.purpose && <p className="text-red-400 text-xs mt-1">{errors.purpose.message}</p>}
              </div>
              <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center disabled:opacity-50">
                {isSubmitting ? '...' : t('requestForm.submit')}
                <ArrowRight size={14} className="arrow-icon" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

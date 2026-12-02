'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslations, useLocale } from 'next-intl'
import { useState } from 'react'
import { CheckCircle, Calendar, Clock3, ArrowRight } from 'lucide-react'

const TIME_SLOTS = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00']

function BookPageInner() {
  const t = useTranslations('booking')
  const locale = useLocale()
  const [success, setSuccess] = useState(false)

  const topicOptions = t.raw('form.topicOptions') as string[]

  const schema = z.object({
    name: z.string().min(1, t('validation.nameRequired')),
    email: z.string().min(1, t('validation.emailRequired')).email(t('validation.emailInvalid')),
    phone: z.string().optional(),
    company: z.string().optional(),
    topic: z.string().min(1, t('validation.topicRequired')),
    message: z.string().optional(),
    preferredDate: z.string().min(1, t('validation.dateRequired')),
    timeSlot: z.string().min(1, t('validation.timeRequired')),
    _hp: z.string().max(0, 'Bot detected'),
  })

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { _hp: '' },
  })

  async function onSubmit(data: z.infer<typeof schema>) {
    const res = await fetch('/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, locale }),
    })
    if (res.ok) { setSuccess(true); reset() }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="glass rounded-2xl p-14 text-center max-w-lg">
          <CheckCircle className="text-green-400 mx-auto mb-5" size={48} />
          <h2 className="text-2xl font-bold text-[#0f172a] mb-3">{t('form.success')}</h2>
          <p className="text-[#64748b]">{t('pricing.note')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #EEF4FF 60%, #e8edf8 100%)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1600&q=80&fit=crop" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.13] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(38,92,192,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(38,92,192,0.07) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="badge mb-5 inline-block">{t('badge')}</span>
          <h1 className="text-h1 text-[#0f172a] mb-4">{t('title')}</h1>
          <p className="text-[#64748b] text-lg">{t('sub')}</p>
          {t('pricing.price') && (
            <div className="inline-flex items-center gap-3 mt-6 px-6 py-3 rounded-xl bg-[#265cc0]/15 border border-[#265cc0]/30">
              <span className="text-2xl font-bold text-[#0f172a]">{t('pricing.price')}</span>
              <span className="text-[#94a3b8] text-sm">{t('pricing.starting')}</span>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-14">
        <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-2xl p-8 space-y-5">
          <input type="text" {...register('_hp')} className="hidden" tabIndex={-1} autoComplete="off" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">{t('form.name')} *</label>
              <input {...register('name')} className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors" />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">{t('form.email')} *</label>
              <input {...register('email')} type="email" className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors" />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">{t('form.phone')}</label>
              <input {...register('phone')} type="tel" className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">{t('form.company')}</label>
              <input {...register('company')} className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">{t('form.topic')} *</label>
            <select {...register('topic')} className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors">
              <option value="">—</option>
              {topicOptions.map((opt: string) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            {errors.topic && <p className="text-red-400 text-xs mt-1">{errors.topic.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">
                <Calendar size={12} className="inline me-1" /> {t('form.date')} *
              </label>
              <input
                {...register('preferredDate')}
                type="date"
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors"
              />
              {errors.preferredDate && <p className="text-red-400 text-xs mt-1">{errors.preferredDate.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">
                <Clock3 size={12} className="inline me-1" /> {t('form.timeSlot')} *
              </label>
              <select {...register('timeSlot')} className="w-full bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors">
                <option value="">—</option>
                {TIME_SLOTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.timeSlot && <p className="text-red-400 text-xs mt-1">{errors.timeSlot.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">{t('form.message')}</label>
            <textarea {...register('message')} rows={3} className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors resize-none" />
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center disabled:opacity-50 text-base py-3.5">
            {isSubmitting ? t('form.submitting') : t('form.submit')}
            <ArrowRight size={16} className="arrow-icon" />
          </button>

          <p className="text-center text-[#cbd5e1] text-xs">{t('pricing.note')}</p>
        </form>
      </div>
    </div>
  )
}

export default BookPageInner

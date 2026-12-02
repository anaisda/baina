'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslations, useLocale } from 'next-intl'
import { useState } from 'react'
import { MapPin, Mail, Clock, Send, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/cn'

function ContactPageInner() {
  const t = useTranslations('contact')
  const locale = useLocale()
  const [success, setSuccess] = useState(false)

  const schema = z.object({
    name: z.string().min(1, t('validation.nameRequired')),
    email: z.string().min(1, t('validation.emailRequired')).email(t('validation.emailInvalid')),
    subject: z.string().min(1, t('validation.subjectRequired')),
    message: z.string().min(10, t('validation.messageTooShort')),
    _hp: z.string().max(0, 'Bot detected'),
  })

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { _hp: '' },
  })

  async function onSubmit(data: z.infer<typeof schema>) {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, locale }),
    })
    if (res.ok) { setSuccess(true); reset() }
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="relative pt-32 pb-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #EEF4FF 60%, #e8edf8 100%)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1600&q=80&fit=crop" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.13] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(38,92,192,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(38,92,192,0.07) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="badge mb-5 inline-block">{t('badge')}</span>
          <h1 className="text-h1 text-[#0f172a] mb-4">{t('title')}</h1>
          <p className="text-[#64748b] text-lg">{t('sub')}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Info */}
        <div className="space-y-5">
          {[
            { icon: MapPin, label: t('info.location') },
            { icon: Mail, label: t('info.email'), href: 'mailto:contact@baina-ai.com' },
            { icon: Clock, label: t('info.response') },
          ].map(({ icon: Icon, label, href }) => (
            <div key={label} className="glass rounded-2xl p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#265cc0]/15 border border-[#265cc0]/25 flex items-center justify-center text-[#265cc0]">
                <Icon size={18} />
              </div>
              {href ? (
                <a href={href} className="text-[#334155] hover:text-[#0f172a] transition-colors text-sm">{label}</a>
              ) : (
                <span className="text-[#334155] text-sm">{label}</span>
              )}
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          {success ? (
            <div className="glass rounded-2xl p-10 text-center">
              <CheckCircle className="text-green-400 mx-auto mb-4" size={40} />
              <h2 className="text-xl font-bold text-[#0f172a] mb-2">{t('form.success')}</h2>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-2xl p-8 space-y-5">
              {/* Honeypot */}
              <input type="text" {...register('_hp')} className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">{t('form.name')}</label>
                  <input {...register('name')} className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] placeholder-white/25 text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors" />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">{t('form.email')}</label>
                  <input {...register('email')} type="email" className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] placeholder-white/25 text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors" />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">{t('form.subject')}</label>
                <input {...register('subject')} className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] placeholder-white/25 text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors" />
                {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#64748b] mb-2 uppercase tracking-wide">{t('form.message')}</label>
                <textarea {...register('message')} rows={5} className="w-full bg-white/[0.04] border border-[#e2e8f0] rounded-xl px-4 py-3 text-[#0f172a] placeholder-white/25 text-sm focus:outline-none focus:border-[#a1ddfb]/40 transition-colors resize-none" />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
              </div>

              <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center disabled:opacity-50">
                <Send size={15} />
                {isSubmitting ? t('form.submitting') : t('form.submit')}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default ContactPageInner

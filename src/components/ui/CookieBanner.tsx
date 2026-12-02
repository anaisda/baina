'use client'
import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { X } from 'lucide-react'
import { cn } from '@/lib/cn'

export default function CookieBanner() {
  const t = useTranslations('cookies')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem('cookie-consent')) setVisible(true)
  }, [])

  function accept() {
    localStorage.setItem('cookie-consent', 'all')
    setVisible(false)
  }
  function decline() {
    localStorage.setItem('cookie-consent', 'essential')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-4 inset-x-4 md:inset-x-auto md:bottom-6 md:left-6 md:max-w-sm z-[9990] animate-focus-in">
      <div className="glass rounded-2xl p-5 shadow-2xl">
        <button
          onClick={decline}
          className="absolute top-3 end-3 p-1 text-[#94a3b8] hover:text-[#0f172a] transition-colors"
          aria-label="Close"
        >
          <X size={16} />
        </button>
        <p className="text-sm text-[#334155] mb-4 pe-4">{t('message')}</p>
        <div className="flex gap-2">
          <button onClick={accept} className="btn-primary text-sm py-2 px-4 flex-1">
            {t('accept')}
          </button>
          <button onClick={decline} className="btn-outline text-sm py-2 px-4">
            {t('decline')}
          </button>
        </div>
      </div>
    </div>
  )
}

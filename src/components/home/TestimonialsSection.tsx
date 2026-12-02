'use client'
import { useState, useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const STATIC_TESTIMONIALS = [
  {
    name: 'Dr. Karim Benali',
    title: 'Director',
    company: 'Private Healthcare Group',
    en: 'Baina built our hospital management system in record time. The team understood both the clinical and the administrative requirements — something rare in software vendors.',
    fr: "Baina a construit notre système de gestion hospitalière en un temps record. L'équipe a compris à la fois les exigences cliniques et administratives — une chose rare chez les éditeurs de logiciels.",
    ar: 'بنت بيّنة نظام إدارة مستشفانا في وقت قياسي. أدرك الفريق كلاً من المتطلبات السريرية والإدارية — وهو أمر نادر لدى موردي البرمجيات.',
  },
  {
    name: 'Nadia Hamdi',
    title: 'Lab Manager',
    company: 'Pharmaceutical Laboratory',
    en: 'The LIMS implementation was smooth and professional. Our audit trails are now automatic and our reports take minutes, not hours.',
    fr: "La mise en place du LIMS s'est déroulée de manière fluide et professionnelle. Nos pistes d'audit sont désormais automatiques et nos rapports prennent des minutes, pas des heures.",
    ar: 'كان تطبيق نظام LIMS سلساً ومهنياً. أصبحت مسارات التدقيق لدينا تلقائية الآن وتستغرق تقاريرنا دقائق بدلاً من ساعات.',
  },
  {
    name: 'Prof. Yacine Meziane',
    title: 'AI Research Lead',
    company: 'University of Algiers',
    en: "Baina's R&D team co-authored our paper and helped us navigate the publication process. Their academic rigor matches the best international labs.",
    fr: "L'équipe R&D de Baina a co-écrit notre article et nous a aidés à naviguer dans le processus de publication. Leur rigueur académique est à la hauteur des meilleurs laboratoires internationaux.",
    ar: 'شارك فريق بحث وتطوير بيّنة في تأليف ورقتنا البحثية وساعدنا في التنقل خلال عملية النشر. دقتهم الأكاديمية تضاهي أفضل المختبرات الدولية.',
  },
]

export default function TestimonialsSection() {
  const t = useTranslations('testimonials')
  const locale = useLocale()
  const isAr = locale === 'ar'
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(c => (c - 1 + STATIC_TESTIMONIALS.length) % STATIC_TESTIMONIALS.length)
  const next = () => setCurrent(c => (c + 1) % STATIC_TESTIMONIALS.length)
  const item = STATIC_TESTIMONIALS[current]
  const content = locale === 'fr' ? item.fr : locale === 'ar' ? item.ar : item.en

  return (
    <section ref={ref} className="py-28 px-6 bg-[#040e22] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#265cc0]/5 via-transparent to-[#a1ddfb]/5 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.span className="badge" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
          {t('badge')}
        </motion.span>
        <motion.h2
          className="text-h2 text-white mt-4 mb-14"
          initial={{ opacity: 0, filter: 'blur(8px)' }}
          animate={inView ? { opacity: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {t('title')}
        </motion.h2>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="glass rounded-2xl p-10 md:p-14"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              dir={isAr ? 'rtl' : 'ltr'}
            >
              <div className="flex justify-center gap-1 mb-7">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className="text-[#a1ddfb] fill-[#a1ddfb]" />
                ))}
              </div>

              <blockquote className="text-xl md:text-2xl text-white/80 leading-relaxed font-light mb-8 italic">
                "{content}"
              </blockquote>

              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#265cc0] to-[#a1ddfb] flex items-center justify-center text-white font-bold text-sm">
                  {item.name[0]}
                </div>
                <div className="text-start">
                  <div className="text-white font-semibold text-sm">{item.name}</div>
                  <div className="text-white/40 text-xs">{item.title} · {item.company}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all">
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {STATIC_TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-[#a1ddfb] w-6' : 'bg-white/20'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

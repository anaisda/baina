import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'

const INSIGHTS = [
  {
    slug: 'lims-implementation-guide',
    category: 'LIMS',
    titleEn: 'How to choose and implement a LIMS for a pharmaceutical lab',
    titleFr: 'Comment choisir et mettre en œuvre un LIMS pour un laboratoire pharmaceutique',
    titleAr: 'كيفية اختيار وتطبيق نظام LIMS لمختبر صيدلاني',
    date: '2025-10',
    readMin: 8,
    contentEn: `Choosing a Laboratory Information Management System (LIMS) is one of the most consequential decisions a pharmaceutical laboratory makes. The right system accelerates sample tracking, ensures GMP/GLP compliance, and reduces reporting time by an order of magnitude. The wrong one becomes an expensive obstacle.

## What is a LIMS and why does it matter?

A LIMS is a software platform that manages samples, workflows, results, certificates of analysis and audit trails across the laboratory. In a regulated environment, every action must be logged and every deviation must be explained. A LIMS automates that burden — but only if it is configured correctly for your specific processes.

## Step 1: Define your requirements before you talk to vendors

The biggest mistake laboratories make is evaluating vendors before defining requirements. Before any demo, write down:

- **Sample types**: what comes in, in what containers, with what identifiers?
- **Workflows**: which tests does each sample type require, in which order?
- **Results format**: numerical, qualitative, images, spectra?
- **Compliance requirements**: GMP, GLP, ISO 17025, pharmacopeia references?
- **Integrations**: instruments (HPLC, GC, spectrophotometers), ERP, QMS?
- **Users and roles**: how many concurrent users? What access levels?

Write this as a Requirements Specification (RS). It becomes your evaluation checklist and your implementation contract.

## Step 2: Evaluate vendors against your RS

Request a scripted demo — not a marketing demo. Send the RS to each vendor and ask them to show how their system handles your specific workflows. Watch for:

- **Configurability vs customization**: a good LIMS should handle your workflows through configuration (no code). Customization (code) means higher cost, longer delivery, and future upgrade pain.
- **Validation package**: do they provide IQ/OQ/PQ documentation? Can they support your validation?
- **Local support**: in Algeria, response time matters. Does the vendor have local partners?

## Step 3: Plan the implementation

A LIMS implementation has four phases:

1. **Configuration** (4–8 weeks): map your workflows into the system, define samples, tests, specifications, users, roles.
2. **Integration** (2–4 weeks): connect instruments and other systems. This is where most delays happen — budget time here.
3. **Validation** (4–8 weeks): IQ, OQ, PQ. Each protocol must be executed and documented. Do not skip this.
4. **Training and go-live** (2 weeks): train users, run parallel operation, go live.

For a 50-person lab, plan for 3–4 months total, with a dedicated internal project lead.

## Step 4: Choose your data strategy

Before go-live, decide how to handle historical data. Options:

- **Fresh start**: enter only new samples post-go-live. Simple but loses history.
- **Full migration**: migrate all historical data. Expensive and risky.
- **Hybrid**: migrate a summary (open samples, current specifications) but archive old data in read-only form. Usually the right balance.

## Common mistakes to avoid

- **Underestimating instrument integration**: each instrument has quirks. Budget 2–3x the vendor's estimate for this.
- **Skipping the validation**: in a regulated lab, an unvalidated LIMS is not usable for release testing. Validation is not optional.
- **Over-configuring in phase 1**: start with the core workflows, go live, then add complexity. Trying to configure everything before go-live is the fastest way to delay a project by 6 months.
- **No change management**: users who understand why the LIMS exists will adopt it. Users who had it imposed on them will find workarounds.

## Conclusion

A well-chosen, well-implemented LIMS transforms laboratory operations. The key is rigorous requirements work before vendor selection, honest evaluation of vendor capabilities, and disciplined implementation. If you are starting this process and would like guidance, the Baina team has implemented LIMS solutions in pharmaceutical, clinical and research laboratories — we are happy to advise.`,
    excerptEn: 'A practical guide to selecting the right laboratory information management system — from requirements gathering to go-live.',
    excerptFr: "Un guide pratique pour sélectionner le bon système de gestion de l'information de laboratoire — des exigences à la mise en service.",
    excerptAr: 'دليل عملي لاختيار نظام إدارة معلومات المختبر المناسب — من تجميع المتطلبات إلى الإطلاق.',
  },
  {
    slug: 'arabic-nlp-state-of-art',
    category: 'Research',
    titleEn: 'Arabic NLP in 2025: state of the art and practical gaps',
    titleFr: 'TALN arabe en 2025 : état de l\'art et lacunes pratiques',
    titleAr: 'معالجة اللغة العربية الطبيعية عام 2025: أحدث التطورات والفجوات العملية',
    date: '2025-09',
    readMin: 12,
    contentEn: `Arabic NLP has advanced significantly in the past three years. Models like CAMeLBERT, AraGPT2, and multilingual LLMs fine-tuned on Arabic data have pushed benchmark scores to competitive levels. But benchmarks and production are different things. This article gives an honest account of what Arabic NLP can and cannot do today.

## What works well

**Sentiment analysis on Modern Standard Arabic (MSA)** is now reliable. Models trained on news corpora and social media data achieve F1 scores above 0.85 on most standard benchmarks. If your use case involves formal documents, press releases, or business communication, MSA sentiment is a solved problem.

**Named Entity Recognition (NER)** for Arabic has improved substantially. ANERCorp and WANNa datasets have produced models that handle names, organizations and locations in formal Arabic well. Performance on names with diacritics is particularly strong.

**Machine translation (Arabic ↔ English/French)** has reached near-human quality for formal text. NLLB-200 and commercial APIs perform well for business translation. The main remaining weakness is domain-specific vocabulary — medical, legal, and technical terms still require domain-adapted models or glossaries.

## What remains difficult

**Dialectal Arabic** is still a major unsolved problem. The gap between MSA and Algerian Darija (or Egyptian, Levantine, Gulf dialects) is enormous — comparable to the gap between Latin and Italian. A model trained on MSA will perform poorly on Darija. Datasets for Algerian Darija in particular are scarce. At Baina, we are actively building Darija corpora specifically for this reason.

**Arabic speech recognition (ASR)** has improved with Whisper and similar models, but Algerian-accented Arabic remains a challenge. The vocabulary, codeswitching with French, and dialectal variation make ASR for Algerian speech harder than for Gulf or Egyptian variants, which have more training data.

**Long-document understanding**: Arabic documents, especially legal and regulatory texts, often contain complex nested structures, archaic vocabulary, and mixed-direction content (Arabic text with embedded French or English). Retrieval-augmented generation (RAG) over Arabic legal documents is still unreliable without significant pre-processing.

**Low-resource Arabic languages**: Tamazight (Berber), Kabyle and other languages spoken in Algeria are severely under-resourced. No production-ready NLP models exist for these languages.

## Practical recommendations

For teams building Arabic NLP systems today:

1. **Determine your dialect first**. If your use case is MSA (formal government, business, news), you have strong model choices. If it is dialectal, assess whether your specific dialect has training data.
2. **Evaluate on your own data, not benchmarks**. Arabic benchmark datasets often do not reflect the domain and register of real-world use cases.
3. **Plan for Arabic-specific preprocessing**: diacritic removal, normalization of alef forms, handling of right-to-left text in mixed environments.
4. **Consider speech-to-text carefully**: if your use case involves Algerian accents, budget for data collection and fine-tuning. Generic ASR will not meet production quality.

Arabic NLP is at an inflection point. The models exist. The infrastructure exists. What is missing, especially for North African and Algerian applications, is domain-specific data and fine-tuning. That is the gap we work on at Baina Research.`,
    excerptEn: 'An honest review of what Arabic NLP models can and cannot do today, and where the real research gaps remain.',
    excerptFr: 'Un examen honnête de ce que les modèles TALN arabe peuvent et ne peuvent pas faire aujourd\'hui, et où se situent les véritables lacunes de recherche.',
    excerptAr: 'مراجعة صادقة لما يمكن ولا يمكن لنماذج معالجة اللغة الطبيعية العربية القيام به اليوم، وأين تكمن الفجوات البحثية الحقيقية.',
  },
  {
    slug: 'ai-in-algerian-healthcare',
    category: 'Healthcare',
    titleEn: 'AI adoption in Algerian healthcare: challenges and opportunities',
    titleFr: 'L\'adoption de l\'IA dans la santé algérienne : défis et opportunités',
    titleAr: 'اعتماد الذكاء الاصطناعي في الرعاية الصحية الجزائرية: التحديات والفرص',
    date: '2025-08',
    readMin: 10,
    contentEn: `Algeria's healthcare system is undergoing a digital transformation. The national health information system project, combined with pressure from an expanding private clinic sector, has created real momentum for AI and software adoption. Having worked in this space since 2022, we have a ground-level view of what is working and what is not.

## What is driving adoption

The clearest driver is workforce pressure. Algeria has a shortage of specialists relative to the population, particularly outside major cities. AI tools that extend the capacity of generalist practitioners — decision support, automated triage, diagnostic assistance — have a clear value proposition that administrators and physicians understand immediately.

The second driver is regulatory and administrative burden. The documentation requirements for private clinics (accreditation, billing, compliance) have created a large market for practice management and document AI. This is the most commercially viable AI application in Algerian healthcare today.

## What is working in practice

**Hospital information systems (HIS)** are the most mature application. Our HMS implementations have delivered measurable ROI in three areas: scheduling efficiency, billing accuracy, and audit readiness. These are well-understood software problems with established solutions.

**Laboratory systems (LIMS)** in private pharmaceutical labs and clinical labs are another area of genuine success. The structure of laboratory workflows makes them well-suited to automation, and the ROI is clear and fast.

**Administrative document processing** — extracting data from admission forms, insurance claims, prescriptions — is delivering real value. French/Arabic OCR combined with NLP extraction is accurate enough for production use on structured forms.

## Where expectations exceed reality

**Clinical decision support** is frequently requested and rarely deployed successfully. The main barriers are data quality (most Algerian hospitals have poor historical EMR data), regulatory uncertainty around AI liability, and physician acceptance. We have seen multiple projects start, fail to find clean training data, and stall.

**Radiology AI** is a popular topic but practically limited by connectivity and hardware. AI-assisted radiology requires PACS systems, adequate imaging hardware, and fast connectivity. Most Algerian facilities outside Algiers, Oran and Constantine lack this infrastructure.

**Predictive analytics** (predicting readmissions, length-of-stay, complications) requires longitudinal patient data at scale. This data exists in a few large public hospitals but is not accessible for research or commercial use in a systematic way.

## Recommendations for healthcare organizations

If you are evaluating AI for your facility in Algeria:

1. **Start with process automation, not clinical AI**: billing, scheduling, records management. Faster ROI, lower risk.
2. **Invest in data quality first**: an AI system is only as good as the data it runs on. If your EMR is incomplete or inconsistently structured, fix that before buying AI.
3. **Choose local or regional vendors who understand your context**: French/Arabic bilingual interfaces, local support, and understanding of Algerian regulatory requirements are not nice-to-haves.
4. **Pilot small before scaling**: a 90-day pilot in one department is worth more than a 12-month scoping exercise.

The opportunity in Algerian healthcare is real and large. The organizations that invest in solid foundational systems now will be positioned to adopt more advanced AI as the ecosystem matures.`,
    excerptEn: 'An on-the-ground perspective on integrating AI in Algerian hospitals — what works, what does not, and what is next.',
    excerptFr: 'Une perspective terrain sur l\'intégration de l\'IA dans les hôpitaux algériens — ce qui fonctionne, ce qui ne fonctionne pas, et ce qui vient.',
    excerptAr: 'منظور ميداني حول دمج الذكاء الاصطناعي في المستشفيات الجزائرية — ما يعمل، وما لا يعمل، وما هو قادم.',
  },
]

function localField(item: (typeof INSIGHTS)[0], field: 'title' | 'excerpt', locale: string) {
  const key = `${field}${locale.charAt(0).toUpperCase() + locale.slice(1)}` as keyof typeof item
  return (item[key] as string | undefined) ?? (item[`${field}En` as keyof typeof item] as string)
}

export async function generateStaticParams() {
  return INSIGHTS.map(i => ({ slug: i.slug }))
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const insight = INSIGHTS.find(i => i.slug === slug)
  if (!insight) notFound()

  const title = localField(insight, 'title', locale)
  const excerpt = localField(insight, 'excerpt', locale)
  const content = locale === 'ar' || locale === 'fr'
    ? insight.contentEn // non-en content not built yet — fall back to English
    : insight.contentEn

  const isAr = locale === 'ar'
  const backLabel = locale === 'fr' ? 'Retour aux insights' : locale === 'ar' ? 'العودة إلى المقالات' : 'Back to Insights'

  // Simple markdown-to-HTML: headings and paragraphs
  function renderContent(md: string) {
    return md.split('\n\n').map((block, i) => {
      if (block.startsWith('## ')) {
        return <h2 key={i} className="text-2xl font-bold text-[#0f172a] mt-10 mb-4">{block.slice(3)}</h2>
      }
      // Handle bold inline
      const parts = block.split(/(\*\*[^*]+\*\*)/)
      return (
        <p key={i} className="text-[#475569] leading-relaxed mb-5">
          {parts.map((p, j) =>
            p.startsWith('**') ? <strong key={j} className="text-white/90 font-semibold">{p.slice(2, -2)}</strong> : p
          )}
        </p>
      )
    })
  }

  return (
    <div className="min-h-screen bg-white" dir={isAr ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div
        className="relative pt-32 pb-16 px-6 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #EEF4FF 60%, #e8edf8 100%)' }}
      >
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(38,92,192,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(38,92,192,0.07) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="relative max-w-3xl mx-auto">
          <Link
            href={`/${locale}/insights`}
            className="inline-flex items-center gap-2 text-sm text-[#94a3b8] hover:text-[#334155] transition-colors mb-8"
          >
            <ArrowLeft size={14} className={isAr ? 'rotate-180' : ''} />
            {backLabel}
          </Link>

          <div className="flex items-center gap-3 mb-5">
            <span className="badge">{insight.category}</span>
            <span className="text-[#94a3b8] text-sm">{insight.date} · {insight.readMin} min read</span>
          </div>

          <h1 className="text-h1 text-[#0f172a] mb-5 leading-tight">{title}</h1>
          <p className="text-[#64748b] text-lg leading-relaxed">{excerpt}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <article className="prose prose-lg max-w-none">
          {renderContent(content)}
        </article>

        {/* CTA */}
        <div className="mt-16 p-8 glass rounded-2xl text-center">
          <p className="text-[#475569] mb-5 text-sm">
            {locale === 'ar'
              ? 'هل لديك أسئلة أو تريد معرفة المزيد عن هذا الموضوع؟'
              : locale === 'fr'
              ? 'Des questions ou envie d\'en savoir plus sur ce sujet ?'
              : 'Questions or want to know more about this topic?'}
          </p>
          <Link href={`/${locale}/contact`} className="btn-primary">
            {locale === 'ar' ? 'تواصل معنا' : locale === 'fr' ? 'Contactez-nous' : 'Get in touch'}
          </Link>
        </div>
      </div>
    </div>
  )
}

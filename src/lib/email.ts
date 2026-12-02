import nodemailer from 'nodemailer'

function createTransport() {
  if (!process.env.SMTP_USER) {
    return nodemailer.createTransport({ jsonTransport: true })
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  })
}

export async function sendEmail(to: string, subject: string, html: string) {
  const transport = createTransport()
  const info = await transport.sendMail({
    from: process.env.SMTP_FROM ?? 'noreply@baina.dz',
    to,
    subject,
    html,
  })
  if (!process.env.SMTP_USER) {
    console.log('[Email (dev)]', subject, '→', to)
  }
  return info
}

export function bookingConfirmationHtml(data: {
  name: string; topic: string; date: string; time: string; locale: string
}) {
  const content: Record<string, { subject: string; body: string }> = {
    en: {
      subject: `Consultation request received — ${data.topic}`,
      body: `<p>Hello ${data.name},</p><p>We have received your consultation request for <strong>${data.topic}</strong> on <strong>${data.date}</strong> at <strong>${data.time}</strong>.</p><p>We will confirm your appointment within 24 hours.</p><p>Best,<br/>Baina Team<br/>contact@baina-ai.com</p>`,
    },
    fr: {
      subject: `Demande de consultation reçue — ${data.topic}`,
      body: `<p>Bonjour ${data.name},</p><p>Nous avons reçu votre demande de consultation pour <strong>${data.topic}</strong> le <strong>${data.date}</strong> à <strong>${data.time}</strong>.</p><p>Nous confirmerons votre rendez-vous sous 24 heures.</p><p>Cordialement,<br/>L'équipe Baina<br/>contact@baina-ai.com</p>`,
    },
    ar: {
      subject: `تم استلام طلب الاستشارة — ${data.topic}`,
      body: `<p>مرحباً ${data.name}،</p><p>تلقينا طلب استشارتك بخصوص <strong>${data.topic}</strong> في <strong>${data.date}</strong> الساعة <strong>${data.time}</strong>.</p><p>سنؤكد موعدك خلال 24 ساعة.</p><p>مع التحية،<br/>فريق بيّنة<br/>contact@baina-ai.com</p>`,
    },
  }
  const c = content[data.locale] ?? content.en
  return { subject: c.subject, html: wrapEmail(c.body) }
}

export function contactNotificationHtml(data: {
  name: string; email: string; subject: string; message: string
}) {
  return {
    subject: `New contact message: ${data.subject}`,
    html: wrapEmail(`<p><strong>From:</strong> ${data.name} &lt;${data.email}&gt;</p><p><strong>Subject:</strong> ${data.subject}</p><p><strong>Message:</strong></p><blockquote style="border-left:3px solid #265cc0;padding-left:1em;color:#444">${data.message.replace(/\n/g, '<br/>')}</blockquote>`),
  }
}

function wrapEmail(body: string) {
  return `<!DOCTYPE html><html><body style="font-family:system-ui,sans-serif;max-width:600px;margin:0 auto;padding:2rem;color:#222"><div style="margin-bottom:1.5rem"><img src="${process.env.NEXT_PUBLIC_SITE_URL}/logo.svg" alt="Baina" height="32"/></div>${body}<hr style="border:none;border-top:1px solid #eee;margin:2rem 0"/><p style="font-size:0.8rem;color:#888">Baina · Algiers, Algeria · contact@baina-ai.com</p></body></html>`
}

import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import '../globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' })

export const metadata: Metadata = { title: 'Baina Admin', robots: 'noindex,nofollow' }

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={jakarta.variable}>
      <body className="bg-[#040e22] text-[#f4f8fd]">{children}</body>
    </html>
  )
}

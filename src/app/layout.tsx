import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Baina — Make it clear.',
  description: 'AI and software company based in Algeria.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children
}

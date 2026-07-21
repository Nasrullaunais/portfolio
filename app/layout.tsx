import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://nasrullaunais.dev'),
  title: 'Nasrulla Unais — Backend, Mobile, Agentic Systems',
  description: 'Full-stack engineer shipping backend systems, Android apps, and agentic tooling. BSc (Hons) Software Engineering, SLIIT 2027.',
  keywords: ['Full-stack Engineer', 'Software Engineer', 'Backend Developer', 'Android Developer', 'Agentic Workflows', 'SLIIT'],
  authors: [{ name: 'Nasrulla Unais' }],
  openGraph: {
    title: 'Nasrulla Unais — Backend, Mobile, Agentic Systems',
    description: 'Full-stack engineer shipping backend systems, Android apps, and agentic tooling.',
    type: 'website',
    url: 'https://nasrullaunais.dev',
    siteName: 'Nasrulla Unais',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Nasrulla Unais — Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nasrulla Unais — Backend, Mobile, Agentic Systems',
    description: 'Full-stack engineer shipping backend systems, Android apps, and agentic tooling.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  )
}

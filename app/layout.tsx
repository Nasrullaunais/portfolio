import type { Metadata } from 'next'
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://nasrulla.app'),
  title: 'Nasrulla Unais | Full-Stack, Android, and AI Systems',
  description:
    'Portfolio of Nasrulla Unais, Software Engineering undergraduate at SLIIT building full-stack web systems, Android applications, and AI workflows.',
  keywords: [
    'Nasrulla Unais',
    'Software Engineer',
    'Full-Stack Developer',
    'Spring Boot',
    'Ballerina',
    'WSO2',
    'Kotlin',
    'Jetpack Compose',
    'Next.js',
    'SLIIT',
  ],
  authors: [{ name: 'Nasrulla Unais' }],
  openGraph: {
    title: 'Nasrulla Unais | Full-Stack, Android, and AI Systems',
    description:
      'Software Engineering undergraduate at SLIIT building full-stack web systems, Android applications, and AI workflows.',
    type: 'website',
    url: 'https://nasrulla.app',
    siteName: 'Nasrulla Unais',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Nasrulla Unais Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nasrulla Unais | Full-Stack, Android, and AI Systems',
    description:
      'Software Engineering undergraduate at SLIIT building full-stack web systems, Android applications, and AI workflows.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  )
}

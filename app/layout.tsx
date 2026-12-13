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
  title: 'Nasrulla Unais | Software Engineer',
  description:
    'Portfolio of Nasrulla Unais, Contract Software Developer at Genexo AI and Software Engineering student at SLIIT working across backend, frontend, deployment, and monitoring.',
  keywords: [
    'Nasrulla Unais',
    'Software Engineer',
    'Genexo AI',
    'Full-Stack Developer',
    'Spring Boot',
    'Angular',
    'React',
    'Next.js',
    '.NET 8',
    'Flutter',
    'Ballerina',
    'WSO2',
    'Kotlin',
    'Grafana',
    'SLIIT',
  ],
  authors: [{ name: 'Nasrulla Unais' }],
  openGraph: {
    title: 'Nasrulla Unais | Software Engineer',
    description:
      'Contract Software Developer at Genexo AI working across backend, frontend, deployment, and monitoring on a multi-service platform.',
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
    title: 'Nasrulla Unais | Software Engineer',
    description:
      'Contract Software Developer at Genexo AI working across backend, frontend, deployment, and monitoring on a multi-service platform.',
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

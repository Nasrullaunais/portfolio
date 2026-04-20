import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const plusJakartaSans = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-jakarta',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://nasrullaunais.dev'),
  title: 'Nasrulla Unais | Full-Stack Engineer',
  description: 'Full-stack engineer specializing in backend systems, mobile apps, and developer tooling. BSc IT (Hons) Software Engineering, SLIIT 2027.',
  keywords: ['Full-stack Engineer', 'Software Engineer', 'Backend Developer', 'Mobile Developer', 'SLIIT'],
  authors: [{ name: 'Nasrulla Unais' }],
  openGraph: {
    title: 'Nasrulla Unais | Full-Stack Engineer',
    description: 'Full-stack engineer specializing in backend systems, mobile apps, and developer tooling.',
    type: 'website',
    url: 'https://nasrullaunais.dev',
    siteName: 'Nasrulla Unais Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Nasrulla Unais Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nasrulla Unais | Full-Stack Engineer',
    description: 'Full-stack engineer specializing in backend systems, mobile apps, and developer tooling.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  )
}

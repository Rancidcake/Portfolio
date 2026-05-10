import type { Metadata } from 'next'
import { Russo_One, Cormorant_Garamond, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const russoOne = Russo_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-russo',
  display: 'swap',
})

const cormorantGaramond = Cormorant_Garamond({
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Mayank Hete — Agentic AI & Post-Quantum Cryptography',
    template: '%s | Mayank Hete',
  },
  description:
    'Final-year CS engineer at Symbiosis Institute of Technology, Pune. Building at the intersection of Agentic AI, Post-Quantum Cryptography, and ML governance. 3× SCI-indexed researcher.',
  keywords: ['Mayank Hete', 'Agentic AI', 'Post-Quantum Cryptography', 'PQC', 'Machine Learning', 'SIT Pune', 'CRYSTALS-Dilithium', 'Multi-agent LLM'],
  authors: [{ name: 'Mayank Hete', url: 'https://linkedin.com/in/mayankhete' }],
  creator: 'Mayank Hete',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Mayank Hete',
    title: 'Mayank Hete — Agentic AI & Post-Quantum Cryptography',
    description: 'Final-year CS engineer at SIT Pune. 3× SCI-indexed researcher. Building at the frontier of Agentic AI and PQC.',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Mayank Hete' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mayank Hete — Agentic AI & PQC',
    description: 'Final-year CS engineer at SIT Pune. 3× SCI-indexed researcher.',
    images: ['/og-default.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (theme === 'light' || (!theme && !prefersDark)) {
                  document.documentElement.classList.add('light');
                } else {
                  document.documentElement.classList.add('dark');
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body
        className={`${russoOne.variable} ${cormorantGaramond.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}

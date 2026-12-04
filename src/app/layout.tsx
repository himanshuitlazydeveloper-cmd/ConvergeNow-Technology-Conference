import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'Grid Practice Log | Master CSS Grid Through Practice',
  description: 'Learn modern CSS Grid layouts with interactive exercises, practical examples, and measurable progress tracking.',
  keywords: ['CSS Grid', 'CSS', 'Web Development', 'Frontend', 'Practice', 'Learning', 'Tutorial'],
  authors: [{ name: 'Himanshu Shahare' }],
  creator: 'Himanshu Shahare',
  publisher: 'Grid Practice Log',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gridpracticelog.dev',
    title: 'Grid Practice Log | Master CSS Grid Through Practice',
    description: 'Learn modern CSS Grid layouts with interactive exercises, practical examples, and measurable progress tracking.',
    siteName: 'Grid Practice Log',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grid Practice Log | Master CSS Grid Through Practice',
    description: 'Learn modern CSS Grid layouts with interactive exercises, practical examples, and measurable progress tracking.',
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
    { media: '(prefers-color-scheme: dark)', color: '#0F172A' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

import { Providers } from '@/components/providers/Providers'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} antialiased`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
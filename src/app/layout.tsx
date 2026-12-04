/**
 * Root Layout for Grid Practice Log
 */

import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Grid Practice Log - Master CSS Grid Through Practice',
  description:
    'Learn CSS Grid through three practical exercises with live visual demonstrations. Track your practice progress with a completion form and real-time metrics.',
  keywords: ['CSS Grid', 'web development', 'learning', 'frontend', 'tutorial'],
  authors: [{ name: 'Himanshu Shahare' }],
  creator: 'Grid Practice Log',
  publisher: 'Grid Practice Log',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://grid-practice-log.vercel.app',
    siteName: 'Grid Practice Log',
    title: 'Grid Practice Log - Master CSS Grid Through Practice',
    description:
      'Learn CSS Grid through three practical exercises with live visual demonstrations. Track your practice progress.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Grid Practice Log - CSS Grid Learning Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grid Practice Log - Master CSS Grid Through Practice',
    description: 'Learn CSS Grid through three practical exercises with live visual demonstrations.',
    images: ['/og-image.png'],
  },
  verification: {
    other: {
      'project-id': 'D12-010',
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0f1a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
'use client'

import { ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { ThemeProvider } from '@/hooks/useTheme'
import { ToastProvider } from '@/hooks/useToast'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <div className="min-h-screen bg-background dark:bg-slate-950 text-text dark:text-slate-100 antialiased">
          <Header />
          <main className="pt-16">
            {children}
          </main>
          <Footer />
        </div>
      </ToastProvider>
    </ThemeProvider>
  )
}
'use client'

import Link from 'next/link'
import { Code2, Github, Twitter, Linkedin, Mail } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    product: [
      { label: 'Drills', href: '/#drills' },
      { label: 'Log Progress', href: '/#form' },
      { label: 'Dashboard', href: '/#dashboard' },
    ],
    resources: [
      { label: 'CSS Grid Guide', href: 'https://css-tricks.com/snippets/css/complete-guide-grid/' },
      { label: 'MDN Web Docs', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout' },
      { label: 'Grid Garden', href: 'https://cssgridgarden.com/' },
    ],
    connect: [
      { label: 'GitHub', href: 'https://github.com', icon: Github },
      { label: 'Twitter', href: 'https://twitter.com', icon: Twitter },
      { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
      { label: 'Email', href: 'mailto:hello@gridpracticelog.dev', icon: Mail },
    ],
  }

  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary-600 dark:text-primary-400">
              <Code2 className="h-8 w-8" />
              <span>Grid Practice Log</span>
            </Link>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 max-w-xs">
              Master CSS Grid through interactive practice. Learn by doing with hands-on exercises and track your progress.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Product</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.product.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Resources</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.resources.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-1.5"
                  >
                    {link.label}
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Connect</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.connect.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-2"
                  >
                    <link.icon className="h-4 w-4" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              © {currentYear} Grid Practice Log. Built with Next.js, TypeScript, Tailwind CSS, and Neon PostgreSQL.
            </p>
            <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
              <span>Project D12-010</span>
              <span>•</span>
              <span>Developer: Himanshu Shahare</span>
              <span>•</span>
              <span>Tester: Piyanshu</span>
              <span>•</span>
              <span>Deployer: Ayush Meshram</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
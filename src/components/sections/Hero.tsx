'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { Code2, ArrowRight, Zap, BookOpen, TrendingUp, Target } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Hero() {
  const benefits = [
    { icon: Zap, title: 'Interactive Learning', description: 'Practice CSS Grid with live, editable examples you can experiment with in real-time.' },
    { icon: BookOpen, title: 'Worked Examples', description: 'Study complete, explained code solutions for common grid patterns before you practice.' },
    { icon: TrendingUp, title: 'Track Progress', description: 'Log your practice time and visualize your improvement with detailed analytics.' },
    { icon: Target, title: 'Real-World Patterns', description: 'Master the exact grid layouts used in production: two-column, card grids, and full-width items.' },
  ]

  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-100/50 via-transparent to-transparent dark:from-primary-900/20 dark:via-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary-100/50 via-transparent to-transparent dark:from-secondary-900/20 dark:via-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
            <Code2 className="h-4 w-4" />
            Project D12-010 • Grid Practice Log
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mb-6">
            Master CSS Grid{' '}
            <span className="relative">
              <span className="relative z-10">Through Practice</span>
              <span className="absolute bottom-0 left-0 right-0 h-2 bg-primary-500/20 dark:bg-primary-500/30 -z-10" />
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            Learn modern CSS Grid layouts with interactive exercises, practical examples, and measurable progress tracking.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="#drills">
              <Button size="lg" className="w-full sm:w-auto gap-2">
                Start Practising
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="#dashboard">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
          {benefits.map((benefit, index) => (
            <Card
              key={benefit.title}
              variant="elevated"
              padding="lg"
              className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-4">
                  <benefit.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
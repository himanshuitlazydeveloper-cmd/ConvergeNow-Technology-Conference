'use client'

import { useState } from 'react'
import { DrillCard } from '@/components/drills/DrillCard'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { drills } from '@/lib/drills'
import { CompletionForm } from '@/components/forms/CompletionForm'
import { Dashboard } from '@/components/dashboard/Dashboard'
import { CheckCircle2, Clock, Database } from 'lucide-react'
import { useToast } from '@/components/providers/Providers'

export function DrillsSection() {
  const { addToast } = useToast()
  const [completedDrills, setCompletedDrills] = useState<Set<string>>(new Set())
  const [showForm, setShowForm] = useState(false)
  const [selectedDrill, setSelectedDrill] = useState<string>('')

  const handleDrillComplete = (drillKey: string) => {
    setCompletedDrills(prev => new Set(prev).add(drillKey))
    setSelectedDrill(drillKey)
    setShowForm(true)
    const drill = drills.find(d => d.key === drillKey)
    addToast('info', `Great job on "${drill?.title}"! Now log your time.`)
  }

  const handleFormSuccess = () => {
    setShowForm(false)
    setSelectedDrill('')
  }

  return (
    <>
      <section id="drills" className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              CSS Grid Drills
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Practice three fundamental CSS Grid patterns. Each drill includes a worked example and live preview.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {drills.map((drill, index) => (
              <DrillCard
                key={drill.key}
                drill={drill}
                onComplete={handleDrillComplete}
                isCompleted={completedDrills.has(drill.key)}
                style={{ animationDelay: `${index * 150}ms` }}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="form" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {showForm && (
            <div className="max-w-2xl mx-auto animate-slide-down">
              <CompletionForm
                defaultDrill={selectedDrill as any}
                onSuccess={handleFormSuccess}
              />
              <div className="mt-4 text-center">
                <button
                  onClick={() => { setShowForm(false); setSelectedDrill(''); }}
                  className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="dashboard" className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Dashboard />
        </div>
      </section>
    </>
  )
}
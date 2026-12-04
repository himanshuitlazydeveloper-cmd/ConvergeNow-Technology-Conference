'use client'

import { useState } from 'react'
import { DrillKey } from '@/types'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { useToast } from '@/components/providers/Providers'
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { DRILL_KEYS } from '@/lib/validations'
import { drills } from '@/lib/drills'

interface CompletionFormProps {
  onSuccess?: () => void
  defaultDrill?: DrillKey
}

export function CompletionForm({ onSuccess, defaultDrill }: CompletionFormProps) {
  const { addToast } = useToast()
  const [loading, setLoading] = useState(false)
  const [drillKey, setDrillKey] = useState<DrillKey | ''>(defaultDrill || '')
  const [minutesSpent, setMinutesSpent] = useState('')
  const [errors, setErrors] = useState<{ drillKey?: string; minutesSpent?: string }>({})

  const drillOptions = DRILL_KEYS.map(key => {
    const drill = drills.find(d => d.key === key)
    return { value: key, label: drill?.title || key }
  })

  const validateForm = (): boolean => {
    const newErrors: { drillKey?: string; minutesSpent?: string } = {}

    if (!drillKey) {
      newErrors.drillKey = 'Please select a drill'
    }

    const minutes = parseInt(minutesSpent, 10)
    if (!minutesSpent.trim()) {
      newErrors.minutesSpent = 'Minutes spent is required'
    } else if (isNaN(minutes) || !Number.isInteger(minutes)) {
      newErrors.minutesSpent = 'Minutes must be a whole number'
    } else if (minutes < 1) {
      newErrors.minutesSpent = 'Minutes must be at least 1'
    } else if (minutes > 60) {
      newErrors.minutesSpent = 'Minutes must be at most 60'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      addToast('error', 'Please fix the errors above')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          drill_key: drillKey,
          minutes_spent: parseInt(minutesSpent, 10),
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to save completion')
      }

      addToast('success', 'Drill completion saved.')
      setMinutesSpent('')
      setDrillKey('')
      onSuccess?.()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong'
      addToast('error', message)
    } finally {
      setLoading(false)
    }
  }

  const handleMinutesChange = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '')
    setMinutesSpent(numericValue)
    if (errors.minutesSpent) {
      setErrors(prev => ({ ...prev, minutesSpent: undefined }))
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto animate-fade-in">
      <CardHeader>
        <CardTitle className="text-2xl">Log Your Progress</CardTitle>
        <CardDescription>
          Record the time you spent practicing a CSS Grid drill
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="space-y-5">
          <Select
            label="Completed Drill"
            value={drillKey}
            onChange={(e) => setDrillKey(e.target.value as DrillKey | '')}
            options={drillOptions}
            placeholder="Select a drill"
            error={errors.drillKey}
            required
          />

          <Input
            label="Minutes Spent"
            type="number"
            value={minutesSpent}
            onChange={e => handleMinutesChange(e.target.value)}
            placeholder="e.g., 15"
            min={1}
            max={60}
            step={1}
            error={errors.minutesSpent}
            helperText="Whole numbers only, between 1 and 60"
            required
            inputMode="numeric"
          />
        </div>

        <CardFooter className="pt-6">
          <Button
            type="submit"
            className="w-full"
            size="lg"
            loading={loading}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4" />
                Saving...
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Mark Drill Complete
              </>
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
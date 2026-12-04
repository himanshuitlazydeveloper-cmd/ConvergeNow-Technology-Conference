export type DrillKey = 'two-columns' | 'equal-cards' | 'full-width-item'

export interface Drill {
  key: DrillKey
  title: string
  description: string
  cssExample: string
  previewHtml: string
  previewCss: string
}

export interface Completion {
  id: number
  drill_key: DrillKey
  minutes_spent: number
  created_at: string
}

export interface Analytics {
  totalRecords: number
  completionsByDrill: Record<DrillKey, number>
  averageTimeByDrill: Record<DrillKey, number>
  recentCompletions: Completion[]
}

export interface FormState {
  drillKey: DrillKey | ''
  minutesSpent: string
  errors: {
    drillKey?: string
    minutesSpent?: string
  }
}

export interface Toast {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
}
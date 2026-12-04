import { z } from 'zod'

export const DRILL_KEYS = ['two-columns', 'equal-cards', 'full-width-item'] as const

export const completionSchema = z.object({
  drill_key: z.enum(DRILL_KEYS, {
    errorMap: () => ({ message: 'Invalid drill. Must be one of: two-columns, equal-cards, full-width-item' }),
  }),
  minutes_spent: z
    .number({
      required_error: 'Minutes spent is required',
      invalid_type_error: 'Minutes spent must be a number',
    })
    .int('Minutes spent must be a whole number')
    .min(1, 'Minutes spent must be at least 1')
    .max(60, 'Minutes spent must be at most 60'),
})

export type CompletionInput = z.infer<typeof completionSchema>

export const completionResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.object({
    id: z.number(),
    drill_key: z.string(),
    minutes_spent: z.number(),
    created_at: z.string(),
  }).optional(),
})

export type CompletionResponse = z.infer<typeof completionResponseSchema>

export const analyticsResponseSchema = z.object({
  totalRecords: z.number(),
  completionsByDrill: z.record(z.string(), z.number()),
  averageTimeByDrill: z.record(z.string(), z.number()),
  recentCompletions: z.array(z.object({
    id: z.number(),
    drill_key: z.string(),
    minutes_spent: z.number(),
    created_at: z.string(),
  })),
})

export type AnalyticsResponse = z.infer<typeof analyticsResponseSchema>
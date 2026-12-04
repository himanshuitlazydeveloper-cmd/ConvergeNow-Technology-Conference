import { describe, it, expect } from 'vitest'
import { completionSchema, DRILL_KEYS } from '@/lib/validations'

describe('Validation Schemas', () => {
  describe('completionSchema', () => {
    it('should accept valid two-columns submission', () => {
      const result = completionSchema.safeParse({
        drill_key: 'two-columns',
        minutes_spent: 12,
      })
      expect(result.success).toBe(true)
    })

    it('should accept valid equal-cards submission', () => {
      const result = completionSchema.safeParse({
        drill_key: 'equal-cards',
        minutes_spent: 15,
      })
      expect(result.success).toBe(true)
    })

    it('should accept valid full-width-item submission', () => {
      const result = completionSchema.safeParse({
        drill_key: 'full-width-item',
        minutes_spent: 20,
      })
      expect(result.success).toBe(true)
    })

    it('should accept minimum minutes (1)', () => {
      const result = completionSchema.safeParse({
        drill_key: 'two-columns',
        minutes_spent: 1,
      })
      expect(result.success).toBe(true)
    })

    it('should accept maximum minutes (60)', () => {
      const result = completionSchema.safeParse({
        drill_key: 'equal-cards',
        minutes_spent: 60,
      })
      expect(result.success).toBe(true)
    })

    it('should reject zero minutes', () => {
      const result = completionSchema.safeParse({
        drill_key: 'two-columns',
        minutes_spent: 0,
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.minutes_spent?.[0]).toContain('at least 1')
      }
    })

    it('should reject negative minutes', () => {
      const result = completionSchema.safeParse({
        drill_key: 'two-columns',
        minutes_spent: -5,
      })
      expect(result.success).toBe(false)
    })

    it('should reject minutes over 60', () => {
      const result = completionSchema.safeParse({
        drill_key: 'two-columns',
        minutes_spent: 61,
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.minutes_spent?.[0]).toContain('at most 60')
      }
    })

    it('should reject decimal minutes', () => {
      const result = completionSchema.safeParse({
        drill_key: 'two-columns',
        minutes_spent: 12.5,
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.minutes_spent?.[0]).toContain('whole number')
      }
    })

    it('should reject empty minutes', () => {
      const result = completionSchema.safeParse({
        drill_key: 'two-columns',
        minutes_spent: undefined,
      })
      expect(result.success).toBe(false)
    })

    it('should reject invalid drill key', () => {
      const result = completionSchema.safeParse({
        drill_key: 'invalid-drill',
        minutes_spent: 12,
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.drill_key?.[0]).toContain('Invalid drill')
      }
    })

    it('should reject missing drill key', () => {
      const result = completionSchema.safeParse({
        minutes_spent: 12,
      })
      expect(result.success).toBe(false)
    })

    it('should reject missing minutes', () => {
      const result = completionSchema.safeParse({
        drill_key: 'two-columns',
      })
      expect(result.success).toBe(false)
    })

    it('should reject text in minutes', () => {
      const result = completionSchema.safeParse({
        drill_key: 'two-columns',
        minutes_spent: 'abc',
      })
      expect(result.success).toBe(false)
    })

    it('should reject SQL injection attempt in drill key', () => {
      const result = completionSchema.safeParse({
        drill_key: "two-columns'; DROP TABLE grid_completions;--",
        minutes_spent: 12,
      })
      expect(result.success).toBe(false)
    })
  })

  describe('DRILL_KEYS', () => {
    it('should contain exactly three valid drill keys', () => {
      expect(DRILL_KEYS).toHaveLength(3)
      expect(DRILL_KEYS).toContain('two-columns')
      expect(DRILL_KEYS).toContain('equal-cards')
      expect(DRILL_KEYS).toContain('full-width-item')
    })
  })
})
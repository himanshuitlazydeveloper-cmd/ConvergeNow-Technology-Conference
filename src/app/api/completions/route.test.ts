import { describe, it, expect, vi, beforeEach } from 'vitest'
import { POST, GET } from '@/app/api/completions/route'
import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'

// Mock Prisma
vi.mock('@/lib/prisma', () => ({
  default: {
    gridCompletion: {
      create: vi.fn(),
      count: vi.fn(),
      groupBy: vi.fn(),
      findMany: vi.fn(),
    },
  },
}))

const mockPrisma = prisma as any

function createPostRequest(body: object): NextRequest {
  return new NextRequest('http://localhost/api/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

function createGetRequest(): NextRequest {
  return new NextRequest('http://localhost/api/completions', {
    method: 'GET',
  })
}

// GET doesn't use the request, so we can just call it directly
const getRequest = undefined as any

describe('/api/completions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('POST', () => {
    it('should create a completion with valid data', async () => {
      const mockCompletion = {
        id: BigInt(1),
        drillKey: 'two-columns',
        minutesSpent: 12,
        createdAt: new Date('2024-01-15T10:00:00Z'),
      }
      mockPrisma.gridCompletion.create.mockResolvedValue(mockCompletion)

      const request = createPostRequest({
        drill_key: 'two-columns',
        minutes_spent: 12,
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.success).toBe(true)
      expect(data.message).toBe('Drill completion saved.')
      expect(data.data).toEqual({
        id: 1,
        drill_key: 'two-columns',
        minutes_spent: 12,
        created_at: '2024-01-15T10:00:00.000Z',
      })
      expect(mockPrisma.gridCompletion.create).toHaveBeenCalledWith({
        data: {
          drillKey: 'two-columns',
          minutesSpent: 12,
        },
      })
    })

    it('should reject zero minutes', async () => {
      const request = createPostRequest({
        drill_key: 'two-columns',
        minutes_spent: 0,
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
      expect(data.message).toContain('at least 1')
    })

    it('should reject negative minutes', async () => {
      const request = createPostRequest({
        drill_key: 'two-columns',
        minutes_spent: -5,
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
    })

    it('should reject minutes over 60', async () => {
      const request = createPostRequest({
        drill_key: 'two-columns',
        minutes_spent: 61,
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
      expect(data.message).toContain('at most 60')
    })

    it('should reject decimal minutes', async () => {
      const request = createPostRequest({
        drill_key: 'two-columns',
        minutes_spent: 12.5,
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
      expect(data.message).toContain('whole number')
    })

    it('should reject invalid drill key', async () => {
      const request = createPostRequest({
        drill_key: 'invalid-drill',
        minutes_spent: 12,
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
      expect(data.message).toContain('Invalid drill')
    })

    it('should reject missing drill key', async () => {
      const request = createPostRequest({
        minutes_spent: 12,
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
    })

    it('should reject missing minutes', async () => {
      const request = createPostRequest({
        drill_key: 'two-columns',
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.success).toBe(false)
    })

    it('should handle database errors gracefully', async () => {
      mockPrisma.gridCompletion.create.mockRejectedValue(new Error('Database connection failed'))

      const request = createPostRequest({
        drill_key: 'two-columns',
        minutes_spent: 12,
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.success).toBe(false)
      expect(data.message).toBe('Database error. Please try again.')
    })
  })

  describe('GET', () => {
    it('should return analytics data', async () => {
      mockPrisma.gridCompletion.count.mockResolvedValue(5)
      mockPrisma.gridCompletion.groupBy
        .mockResolvedValueOnce([
          { drillKey: 'two-columns', _count: { drillKey: 2 } },
          { drillKey: 'equal-cards', _count: { drillKey: 2 } },
          { drillKey: 'full-width-item', _count: { drillKey: 1 } },
        ])
        .mockResolvedValueOnce([
          { drillKey: 'two-columns', _avg: { minutesSpent: 15 } },
          { drillKey: 'equal-cards', _avg: { minutesSpent: 20 } },
          { drillKey: 'full-width-item', _avg: { minutesSpent: 25 } },
        ])
      mockPrisma.gridCompletion.findMany.mockResolvedValue([
        {
          id: BigInt(5),
          drillKey: 'full-width-item',
          minutesSpent: 25,
          createdAt: new Date('2024-01-15T12:00:00Z'),
        },
        {
          id: BigInt(4),
          drillKey: 'equal-cards',
          minutesSpent: 20,
          createdAt: new Date('2024-01-15T11:00:00Z'),
        },
      ])

      const response = await GET()
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.totalRecords).toBe(5)
      expect(data.completionsByDrill).toEqual({
        'two-columns': 2,
        'equal-cards': 2,
        'full-width-item': 1,
      })
      expect(data.averageTimeByDrill).toEqual({
        'two-columns': 15,
        'equal-cards': 20,
        'full-width-item': 25,
      })
      expect(data.recentCompletions).toHaveLength(2)
    })

    it('should handle empty database', async () => {
      mockPrisma.gridCompletion.count.mockResolvedValue(0)
      mockPrisma.gridCompletion.groupBy.mockResolvedValue([])
      mockPrisma.gridCompletion.findMany.mockResolvedValue([])

      const response = await GET()
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.totalRecords).toBe(0)
      expect(data.completionsByDrill).toEqual({
        'two-columns': 0,
        'equal-cards': 0,
        'full-width-item': 0,
      })
      expect(data.averageTimeByDrill).toEqual({
        'two-columns': 0,
        'equal-cards': 0,
        'full-width-item': 0,
      })
      expect(data.recentCompletions).toEqual([])
    })

    it('should handle database errors gracefully', async () => {
      mockPrisma.gridCompletion.count.mockRejectedValue(new Error('Database connection failed'))

      const response = await GET()
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.success).toBe(false)
      expect(data.message).toBe('Failed to fetch analytics')
    })
  })
})
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { completionSchema, DRILL_KEYS } from '@/lib/validations'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const validationResult = completionSchema.safeParse(body)
    
    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors
      const errorMessage = Object.values(errors).flat().join(', ')
      return NextResponse.json(
        { success: false, message: errorMessage || 'Invalid input' },
        { status: 400 }
      )
    }

    const { drill_key, minutes_spent } = validationResult.data

    const completion = await prisma.gridCompletion.create({
      data: {
        drillKey: drill_key,
        minutesSpent: minutes_spent,
      },
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Drill completion saved.',
        data: {
          id: Number(completion.id),
          drill_key: completion.drillKey,
          minutes_spent: completion.minutesSpent,
          created_at: completion.createdAt.toISOString(),
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error saving completion:', error)
    
    if (error instanceof Error && error.message.includes('P2003')) {
      return NextResponse.json(
        { success: false, message: 'Invalid drill key' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, message: 'Database error. Please try again.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const [totalRecords, completionsByDrill, averageTimeByDrill, recentCompletions] = await Promise.all([
      prisma.gridCompletion.count(),
      prisma.gridCompletion.groupBy({
        by: ['drillKey'],
        _count: { drillKey: true },
      }),
      prisma.gridCompletion.groupBy({
        by: ['drillKey'],
        _avg: { minutesSpent: true },
      }),
      prisma.gridCompletion.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
      }),
    ])

    const completionsByDrillMap: Record<string, number> = {}
    DRILL_KEYS.forEach(key => {
      completionsByDrillMap[key] = 0
    })
    completionsByDrill.forEach(item => {
      completionsByDrillMap[item.drillKey] = item._count.drillKey
    })

    const averageTimeByDrillMap: Record<string, number> = {}
    DRILL_KEYS.forEach(key => {
      averageTimeByDrillMap[key] = 0
    })
    averageTimeByDrill.forEach(item => {
      averageTimeByDrillMap[item.drillKey] = Math.round(Number(item._avg.minutesSpent || 0) * 10) / 10
    })

    return NextResponse.json({
      totalRecords,
      completionsByDrill: completionsByDrillMap,
      averageTimeByDrill: averageTimeByDrillMap,
      recentCompletions: recentCompletions.map(c => ({
        id: Number(c.id),
        drill_key: c.drillKey,
        minutes_spent: c.minutesSpent,
        created_at: c.createdAt.toISOString(),
      })),
    })
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch analytics' },
      { status: 500 }
    )
  }
}
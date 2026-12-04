/**
 * GET /api/metrics
 * Retrieve progress metrics from the database
 */

import { NextResponse } from 'next/server';
import { executeSql } from '@/lib/db';

// Force dynamic rendering - this route requires database access
export const dynamic = 'force-dynamic';

export async function GET(): Promise<NextResponse> {
  try {
    // Execute all three queries in parallel
    const [totalResult, byDrillResult, avgTimeResult] = await Promise.all([
      // Total records
      executeSql`SELECT COUNT(*) as count FROM grid_completions`,

      // Completions by drill
      executeSql`
        SELECT drill_key, COUNT(*) as count
        FROM grid_completions
        GROUP BY drill_key
      `,

      // Average time by drill
      executeSql`
        SELECT drill_key, AVG(minutes_spent)::numeric(10,2) as avg_minutes
        FROM grid_completions
        GROUP BY drill_key
      `,
    ]);

    // Format response
    const totalRecords = Number(totalResult[0]?.count || 0);

    const completionsByDrill = byDrillResult.map((row) => ({
      drill_key: row.drill_key,
      count: Number(row.count),
    }));

    const averageTimeByDrill = avgTimeResult.map((row) => ({
      drill_key: row.drill_key,
      avg_minutes: Number(row.avg_minutes),
    }));

    return NextResponse.json({
      totalRecords,
      completionsByDrill,
      averageTimeByDrill,
    });
  } catch (error) {
    console.error('Error fetching metrics:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch metrics',
      },
      { status: 500 }
    );
  }
}
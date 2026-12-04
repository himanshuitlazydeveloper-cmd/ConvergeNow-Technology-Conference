/**
 * POST /api/completions
 * Handle drill completion form submissions
 */

import { NextRequest, NextResponse } from 'next/server';
import { executeSql } from '@/lib/db';
import { validateAndParseCompletionRequest, ValidationResult } from '@/lib/validation';

// Force dynamic rendering - this route requires database access
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    // Parse request body
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON body' },
        { status: 400 }
      );
    }

    // Validate request
    let validatedData: { drill_key: string; minutes_spent: number };
    try {
      validatedData = validateAndParseCompletionRequest(body);
    } catch (error) {
      const validationError = error as Error & { validationErrors: ValidationResult['errors'] };
      return NextResponse.json(
        {
          success: false,
          error: validationError.validationErrors[0]?.message || 'Validation failed',
          field: validationError.validationErrors[0]?.field,
        },
        { status: 400 }
      );
    }

    // Insert into database using parameterized query
    try {
      await executeSql`
        INSERT INTO grid_completions (drill_key, minutes_spent)
        VALUES (${validatedData.drill_key}, ${validatedData.minutes_spent})
      `;
    } catch (dbError) {
      console.error('Database insertion error:', dbError);

      // Check for constraint violations
      const error = dbError as Error & { code?: string; constraint?: string };
      if (error.code === '23514') {
        // CHECK constraint violation
        if (error.constraint?.includes('drill_key')) {
          return NextResponse.json(
            { success: false, error: 'Invalid drill selection', field: 'drill_key' },
            { status: 400 }
          );
        }
        if (error.constraint?.includes('minutes')) {
          return NextResponse.json(
            { success: false, error: 'Minutes must be between 1 and 60', field: 'minutes_spent' },
            { status: 400 }
          );
        }
        return NextResponse.json(
          { success: false, error: 'Invalid data provided' },
          { status: 400 }
        );
      }

      if (error.code === '23502') {
        // NOT NULL violation
        return NextResponse.json(
          { success: false, error: 'Missing required fields' },
          { status: 400 }
        );
      }

      // Connection or other database error
      return NextResponse.json(
        { success: false, error: 'Database error. Please try again later.' },
        { status: 503 }
      );
    }

    // Success response
    return NextResponse.json(
      {
        success: true,
        message: 'Drill completion saved.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Unexpected error in /api/completions:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
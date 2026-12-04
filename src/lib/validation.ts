/**
 * Server-side validation for Grid Practice Log
 * All validation rules from PRD
 */

import type { DrillKey, CompletionRequest } from '@/types';

const VALID_DRILL_KEYS: DrillKey[] = ['two-columns', 'equal-cards', 'full-width-item'];
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

export interface ValidationResult {
  valid: boolean;
  errors: Array<{ field: 'drill_key' | 'minutes_spent'; message: string }>;
}

export interface ValidatedData {
  drill_key: DrillKey;
  minutes_spent: number;
}

/**
 * Validate drill_key
 */
function validateDrillKey(value: unknown): { valid: boolean; error?: string; value?: DrillKey } {
  if (value === undefined || value === null || value === '') {
    return { valid: false, error: 'Drill selection is required' };
  }

  if (typeof value !== 'string') {
    return { valid: false, error: 'Drill selection must be a string' };
  }

  if (!VALID_DRILL_KEYS.includes(value as DrillKey)) {
    return { valid: false, error: 'Invalid drill selection' };
  }

  return { valid: true, value: value as DrillKey };
}

/**
 * Validate minutes_spent
 */
function validateMinutesSpent(value: unknown): { valid: boolean; error?: string; value?: number } {
  if (value === undefined || value === null || value === '') {
    return { valid: false, error: 'Minutes spent is required' };
  }

  // Check if it's a number type (not string)
  if (typeof value !== 'number') {
    return { valid: false, error: 'Minutes must be a whole number' };
  }

  // Check if it's an integer (no decimals)
  if (!Number.isInteger(value)) {
    return { valid: false, error: 'Minutes must be a whole number' };
  }

  if (value < MIN_MINUTES || value > MAX_MINUTES) {
    return { valid: false, error: `Minutes must be between ${MIN_MINUTES} and ${MAX_MINUTES}` };
  }

  return { valid: true, value };
}

/**
 * Validate complete completion request
 */
export function validateCompletionRequest(data: unknown): ValidationResult {
  const errors: ValidationResult['errors'] = [];

  if (!data || typeof data !== 'object') {
    return {
      valid: false,
      errors: [
        { field: 'drill_key', message: 'Request body is required' },
        { field: 'minutes_spent', message: 'Request body is required' },
      ],
    };
  }

  const request = data as Record<string, unknown>;

  // Validate drill_key
  const drillResult = validateDrillKey(request.drill_key);
  if (!drillResult.valid) {
    errors.push({ field: 'drill_key', message: drillResult.error! });
  }

  // Validate minutes_spent
  const minutesResult = validateMinutesSpent(request.minutes_spent);
  if (!minutesResult.valid) {
    errors.push({ field: 'minutes_spent', message: minutesResult.error! });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Validate and return typed data (throws on invalid)
 */
export function validateAndParseCompletionRequest(data: unknown): ValidatedData {
  const result = validateCompletionRequest(data);

  if (!result.valid) {
    const error = new Error('Validation failed') as Error & { validationErrors: ValidationResult['errors'] };
    error.validationErrors = result.errors;
    throw error;
  }

  // At this point we know the data is valid
  const request = data as CompletionRequest;
  return {
    drill_key: request.drill_key,
    minutes_spent: request.minutes_spent,
  };
}

/**
 * Client-side validation helpers (mirrors server logic)
 */
export const clientValidation = {
  drillKey: (value: string): string | null => {
    if (!value) return 'Drill selection is required';
    if (!VALID_DRILL_KEYS.includes(value as DrillKey)) return 'Invalid drill selection';
    return null;
  },

  minutesSpent: (value: string | number): string | null => {
    if (value === '' || value === null || value === undefined) return 'Minutes spent is required';

    const num = typeof value === 'string' ? parseFloat(value) : value;

    if (isNaN(num)) return 'Minutes must be a whole number';
    if (!Number.isInteger(num)) return 'Minutes must be a whole number';
    if (num < MIN_MINUTES || num > MAX_MINUTES) return `Minutes must be between ${MIN_MINUTES} and ${MAX_MINUTES}`;

    return null;
  },
};
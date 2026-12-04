/**
 * TypeScript type definitions for Grid Practice Log
 */

export type DrillKey = 'two-columns' | 'equal-cards' | 'full-width-item';

export interface CompletionRequest {
  drill_key: DrillKey;
  minutes_spent: number;
}

export interface CompletionSuccessResponse {
  success: true;
  message: 'Drill completion saved.';
}

export interface CompletionErrorResponse {
  success: false;
  error: string;
  field?: 'drill_key' | 'minutes_spent';
}

export type CompletionResponse = CompletionSuccessResponse | CompletionErrorResponse;

export interface CompletionRecord {
  id: number;
  drill_key: DrillKey;
  minutes_spent: number;
  created_at: string;
}

export interface MetricsResponse {
  totalRecords: number;
  completionsByDrill: Array<{
    drill_key: DrillKey;
    count: number;
  }>;
  averageTimeByDrill: Array<{
    drill_key: DrillKey;
    avg_minutes: number;
  }>;
}

export interface Exercise {
  key: DrillKey;
  title: string;
  description: string;
  codeExample: string;
  gridConfig: GridConfig;
}

export interface GridConfig {
  templateColumns: string;
  templateRows?: string;
  items: GridItem[];
}

export interface GridItem {
  content: string;
  columnStart?: number;
  columnEnd?: number;
  rowStart?: number;
  rowEnd?: number;
  className?: string;
}

export interface FormState {
  drill_key: DrillKey;
  minutes_spent: number;
  status: 'idle' | 'submitting' | 'success' | 'error';
  errorMessage?: string;
  fieldErrors?: {
    drill_key?: string;
    minutes_spent?: string;
  };
}

export interface Toast {
  id: string;
  type: 'success' | 'error';
  message: string;
}
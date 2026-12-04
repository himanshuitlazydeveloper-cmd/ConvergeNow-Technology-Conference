/**
 * Neon PostgreSQL Database Connection
 * Uses the official @neondatabase/serverless driver
 * Lazy initialization to avoid build-time errors
 */

import { neon, neonConfig } from '@neondatabase/serverless';
import ws from 'ws';

// Configure WebSocket for Neon serverless driver
neonConfig.webSocketConstructor = ws;

// Lazy initialization of SQL connection
let _sql: ReturnType<typeof neon> | null = null;

function getSql() {
  if (!_sql) {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error('DATABASE_URL environment variable is not set');
    }
    _sql = neon(databaseUrl);
  }
  return _sql;
}

/**
 * Execute a query with error handling
 */
export async function query<T = any>(strings: TemplateStringsArray, ...values: any[]): Promise<T[]> {
  try {
    const sql = getSql();
    const result = await sql(strings, ...values);
    return result as T[];
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

/**
 * Execute a single row query
 */
export async function queryOne<T = any>(strings: TemplateStringsArray, ...values: any[]): Promise<T | null> {
  const results = await query<T>(strings, ...values);
  return results[0] || null;
}

/**
 * Execute a raw SQL template query (for use in API routes)
 */
export async function executeSql(strings: TemplateStringsArray, ...values: any[]): Promise<Record<string, any>[]> {
  const sql = getSql();
  const result = await sql(strings, ...values);
  return result as Record<string, any>[];
}

/**
 * Test database connection
 */
export async function testConnection(): Promise<boolean> {
  try {
    const sql = getSql();
    await sql`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

// Export a getter for sql to maintain backward compatibility
export const sql = new Proxy({} as ReturnType<typeof neon>, {
  get(_, prop) {
    const sql = getSql();
    return (sql as any)[prop];
  },
});
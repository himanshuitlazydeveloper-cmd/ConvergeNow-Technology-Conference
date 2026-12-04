/**
 * Metrics Dashboard Component
 * Displays progress metrics from the database
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { MetricsResponse } from '@/types';

interface MetricsDashboardProps {
  initialMetrics?: MetricsResponse;
}

export default function MetricsDashboard({ initialMetrics }: MetricsDashboardProps) {
  const [metrics, setMetrics] = useState<MetricsResponse | null>(initialMetrics || null);
  const [loading, setLoading] = useState(!initialMetrics);
  const [error, setError] = useState<string | null>(null);

  const fetchMetrics = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/metrics');

      if (!response.ok) {
        throw new Error('Failed to fetch metrics');
      }

      const data = await response.json();
      setMetrics(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load metrics');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch on mount and listen for completion events
  useEffect(() => {
    if (!initialMetrics) {
      fetchMetrics();
    }

    const handleCompletionSaved = () => {
      fetchMetrics();
    };

    window.addEventListener('completion-saved', handleCompletionSaved);
    return () => window.removeEventListener('completion-saved', handleCompletionSaved);
  }, [fetchMetrics, initialMetrics]);

  // Format number for display
  const formatNumber = (num: number): string => {
    return new Intl.NumberFormat().format(num);
  };

  const formatAverage = (num: number): string => {
    return num % 1 === 0 ? num.toString() : num.toFixed(1);
  };

  // Get count for a specific drill
  const getDrillCount = (drillKey: string): number => {
    if (!metrics) return 0;
    const found = metrics.completionsByDrill.find((d) => d.drill_key === drillKey);
    return found?.count || 0;
  };

  // Get average for a specific drill
  const getDrillAverage = (drillKey: string): number => {
    if (!metrics) return 0;
    const found = metrics.averageTimeByDrill.find((d) => d.drill_key === drillKey);
    return found?.avg_minutes || 0;
  };

  if (loading) {
    return (
      <section id="metrics" className="section" aria-labelledby="metrics-title">
        <div className="container">
          <h2 id="metrics-title" className="text-h2 mb-8">
            Progress Metrics
          </h2>
          <div className="metrics-grid" role="status" aria-live="polite">
            {[1, 2, 3].map((i) => (
              <div key={i} className="metric-card">
                <div className="skeleton" style={{ height: '24px', width: '120px' }} />
                <div className="skeleton" style={{ height: '48px', width: '80px', marginTop: '16px' }} />
                <div className="skeleton" style={{ height: '16px', width: '100%', marginTop: '16px' }} />
                <div className="skeleton" style={{ height: '16px', width: '100%', marginTop: '8px' }} />
                <div className="skeleton" style={{ height: '16px', width: '100%', marginTop: '8px' }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="metrics" className="section" aria-labelledby="metrics-title">
        <div className="container">
          <h2 id="metrics-title" className="text-h2 mb-8">
            Progress Metrics
          </h2>
          <div className="card metric-empty">
            <svg className="metric-empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p>Failed to load metrics</p>
            <button onClick={fetchMetrics} className="btn btn-primary mt-4" style={{ width: 'auto' }}>
              Retry
            </button>
          </div>
        </div>
      </section>
    );
  }

  const totalRecords = metrics?.totalRecords || 0;
  const hasData = totalRecords > 0;

  return (
    <section id="metrics" className="section" aria-labelledby="metrics-title">
      <div className="container">
        <h2 id="metrics-title" className="text-h2 mb-8">
          Progress Metrics
        </h2>

        <div className="metrics-grid" role="region" aria-label="Practice metrics">
          {/* Total Records Card */}
          <article className="metric-card">
            <header className="metric-header">
              <span className="metric-title">Saved Records</span>
              <svg className="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </header>
            <div className="metric-value">{formatNumber(totalRecords)}</div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
              {totalRecords === 1 ? 'completion' : 'completions'}
            </p>
          </article>

          {/* Completions by Drill Card */}
          <article className="metric-card">
            <header className="metric-header">
              <span className="metric-title">Completions by Drill</span>
              <svg className="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </header>
            {hasData ? (
              <>
                <div className="metric-value">{formatNumber(totalRecords)}</div>
                <div className="metric-breakdown">
                  {DRILL_KEYS.map((key) => {
                    const count = getDrillCount(key);
                    const percentage = totalRecords > 0 ? Math.round((count / totalRecords) * 100) : 0;
                    return (
                      <div key={key} className="metric-breakdown-item">
                        <span className="metric-breakdown-label">{DRILL_LABELS[key]}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                          <span className="metric-breakdown-value">{count}</span>
                          <span style={{ color: 'var(--color-text-subtle)', fontSize: 'var(--text-xs)' }}>
                            ({percentage}%)
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <div className="metric-value">0</div>
                <p style={{ color: 'var(--color-text-subtle)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-4)' }}>
                  No completions yet
                </p>
              </>
            )}
          </article>

          {/* Average Time by Drill Card */}
          <article className="metric-card">
            <header className="metric-header">
              <span className="metric-title">Average Time by Drill</span>
              <svg className="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </header>
            {hasData ? (
              <>
                <div className="metric-value">
                  {formatNumber(Math.round(metrics!.averageTimeByDrill.reduce((sum, d) => sum + d.avg_minutes, 0) / metrics!.averageTimeByDrill.length))} min
                </div>
                <div className="metric-breakdown">
                  {DRILL_KEYS.map((key) => {
                    const avg = getDrillAverage(key);
                    const count = getDrillCount(key);
                    if (count === 0) return null;
                    return (
                      <div key={key} className="metric-breakdown-item">
                        <span className="metric-breakdown-label">{DRILL_LABELS[key]}</span>
                        <span className="metric-breakdown-value">{formatAverage(avg)} min</span>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <div className="metric-value">—</div>
                <p style={{ color: 'var(--color-text-subtle)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-4)' }}>
                  No data available
                </p>
              </>
            )}
          </article>
        </div>

        {!hasData && (
          <div className="card metric-empty" style={{ marginTop: 'var(--space-8)', maxWidth: '400px', marginLeft: 'auto', marginRight: 'auto' }}>
            <svg className="metric-empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
            <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)', color: 'var(--color-text)' }}>
              No practice data yet
            </h3>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Complete your first exercise to see metrics here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

// Import DRILL_KEYS and DRILL_LABELS
import { DRILL_KEYS, DRILL_LABELS } from '@/data/exercises';
/**
 * Main Landing Page - Grid Practice Log
 * Composes all sections: Hero, Exercises, Completion Form, Metrics
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import type { MetricsResponse } from '@/types';
import { exercises } from '@/data/exercises';
import Hero from '@/components/Hero';
import ExerciseCard from '@/components/ExerciseCard';
import CompletionForm from '@/components/CompletionForm';
import MetricsDashboard from '@/components/MetricsDashboard';

export default function HomePage() {
  const [selectedDrill, setSelectedDrill] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null);
  const [metricsLoaded, setMetricsLoaded] = useState(false);

  // Fetch initial metrics
  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch('/api/metrics');
        if (response.ok) {
          const data = await response.json();
          setMetrics(data);
        }
      } catch {
        // Silently fail - metrics will show empty state
      } finally {
        setMetricsLoaded(true);
      }
    };

    fetchMetrics();
  }, []);

  // Listen for completion events to refresh metrics
  useEffect(() => {
    const handleCompletionSaved = async () => {
      try {
        const response = await fetch('/api/metrics');
        if (response.ok) {
          const data = await response.json();
          setMetrics(data);
        }
      } catch {
        // Ignore
      }
    };

    window.addEventListener('completion-saved', handleCompletionSaved);
    return () => window.removeEventListener('completion-saved', handleCompletionSaved);
  }, []);

  const handleStartPracticing = useCallback(() => {
    const exercisesSection = document.getElementById('exercises');
    if (exercisesSection) {
      exercisesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleMarkComplete = useCallback((drillKey: string) => {
    setSelectedDrill(drillKey);
    const formSection = document.getElementById('completion');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Focus the form after scroll
      setTimeout(() => {
        const firstInput = formSection.querySelector('select, input') as HTMLElement;
        firstInput?.focus();
      }, 500);
    }
  }, []);

  return (
    <main id="main">
      {/* Section 1: Introduction */}
      <Hero onStartPracticing={handleStartPracticing} />

      {/* Section 2: CSS Grid Exercises */}
      <section id="exercises" className="exercises-section section" aria-labelledby="exercises-title">
        <div className="container">
          <header style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
            <h2 id="exercises-title" className="text-h2">
              CSS Grid Exercises
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-lg)', marginTop: 'var(--space-3)' }}>
              Practice the fundamental CSS Grid patterns with interactive demonstrations
            </p>
          </header>

          <div className="exercises-grid" role="list">
            {exercises.map((exercise) => (
              <ExerciseCard
                key={exercise.key}
                exercise={exercise}
                onMarkComplete={handleMarkComplete}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Completion Form */}
      <CompletionForm initialDrillKey={selectedDrill as any} />

      {/* Section 4: Metrics Dashboard */}
      {metricsLoaded && (
        <MetricsDashboard initialMetrics={metrics || undefined} />
      )}

      {/* Footer */}
      <footer className="footer" role="contentinfo">
        <div className="container footer-content">
          <p>© 2026 Grid Practice Log. Project D12-010.</p>
          <div className="footer-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="#home">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
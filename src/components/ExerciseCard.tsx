/**
 * Exercise Card Component
 * Displays a single CSS Grid exercise with description, code example, and live preview
 */

'use client';

import { useRef } from 'react';
import type { Exercise } from '@/types';
import GridPreview from './GridPreview';

interface ExerciseCardProps {
  exercise: Exercise;
  onMarkComplete: (_drillKey: string) => void;
}

export default function ExerciseCard({ exercise, onMarkComplete }: ExerciseCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const handleMarkComplete = () => {
    onMarkComplete(exercise.key);
  };

  // Format code example with syntax highlighting spans
  const formatCode = (code: string) => {
    // Simple syntax highlighting for CSS
    return code
      .replace(/(grid-template-columns|grid-column|repeat)/g, '<span class="code-keyword">$1</span>')
      .replace(/(\d+fr|1fr|-\d+)/g, '<span class="code-value">$1</span>')
      .replace(/([{}();:])/g, '<span class="code-punctuation">$1</span>')
      .replace(/(1\s*\/\s*-1)/g, '<span class="code-value">$1</span>');
  };

  return (
    <article
      ref={cardRef}
      className="card exercise-card"
      style={{ borderTop: '3px solid var(--color-primary)' }}
    >
      <div className="exercise-card-content">
        <header className="card-header">
          <h3 className="card-title">{exercise.title}</h3>
          <p className="card-description">{exercise.description}</p>
        </header>

        <div className="exercise-code">
          <div className="code-block">
            <code>
              {formatCode(exercise.codeExample).split('\n').map((line, i) => (
                <span key={i} style={{ display: 'block' }}>
                  {line}
                  <br />
                </span>
              ))}
            </code>
          </div>
        </div>

        <div className="exercise-preview">
          <GridPreview config={exercise.gridConfig} />
        </div>
      </div>

      <footer className="exercise-action">
        <button
          onClick={handleMarkComplete}
          className="btn btn-primary btn-full"
          aria-label={`Mark ${exercise.title} exercise as complete`}
        >
          Mark Complete
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </button>
      </footer>
    </article>
  );
}
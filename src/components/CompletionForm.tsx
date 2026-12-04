/**
 * Completion Form Component
 * Handles drill completion submission with validation
 */

'use client';

import { useState, useEffect, useCallback, FormEvent, ChangeEvent } from 'react';
import type { DrillKey, FormState } from '@/types';
import { clientValidation, DRILL_KEYS, DRILL_LABELS } from '@/data/exercises';
import { ToastContainer, Toast } from './Toast';

interface CompletionFormProps {
  initialDrillKey?: DrillKey;
}

export default function CompletionForm({ initialDrillKey }: CompletionFormProps) {
  const [formState, setFormState] = useState<FormState>({
    drill_key: initialDrillKey || 'two-columns',
    minutes_spent: 12,
    status: 'idle',
  });

  const [fieldErrors, setFieldErrors] = useState<{
    drill_key?: string;
    minutes_spent?: string;
  }>({});

  const [touched, setTouched] = useState<{
    drill_key: boolean;
    minutes_spent: boolean;
  }>({
    drill_key: false,
    minutes_spent: false,
  });

  const [toasts, setToasts] = useState<Toast[]>([]);

  // Update drill key when prop changes
  useEffect(() => {
    if (initialDrillKey && formState.status === 'idle') {
      setFormState((prev) => ({ ...prev, drill_key: initialDrillKey }));
    }
  }, [initialDrillKey, formState.status]);

  const addToast = useCallback((type: 'success' | 'error', message: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, type, message }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const validateField = useCallback((name: 'drill_key' | 'minutes_spent', value: string | number) => {
    if (name === 'drill_key') {
      return clientValidation.drillKey(value as string);
    }
    return clientValidation.minutesSpent(value);
  }, []);

  const handleDrillChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as DrillKey;
    setFormState((prev) => ({ ...prev, drill_key: value, errorMessage: undefined }));

    if (touched.drill_key) {
      const error = validateField('drill_key', value);
      setFieldErrors((prev) => ({ ...prev, drill_key: error || undefined }));
    }
  };

  const handleMinutesChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const numValue = value === '' ? 0 : parseInt(value, 10);

    setFormState((prev) => ({ ...prev, minutes_spent: numValue, errorMessage: undefined }));

    if (touched.minutes_spent) {
      const error = validateField('minutes_spent', value);
      setFieldErrors((prev) => ({ ...prev, minutes_spent: error || undefined }));
    }
  };

  const handleBlur = (name: 'drill_key' | 'minutes_spent') => {
    setTouched((prev) => ({ ...prev, [name]: true }));

    const value = name === 'drill_key' ? formState.drill_key : formState.minutes_spent;
    const error = validateField(name, value);
    setFieldErrors((prev) => ({ ...prev, [name]: error || undefined }));
  };

  const validateForm = (): boolean => {
    const drillError = validateField('drill_key', formState.drill_key);
    const minutesError = validateField('minutes_spent', formState.minutes_spent);

    const errors = {
      drill_key: drillError || undefined,
      minutes_spent: minutesError || undefined,
    };

    setFieldErrors(errors);
    setTouched({ drill_key: true, minutes_spent: true });

    return !drillError && !minutesError;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      addToast('error', 'Please fix the errors above');
      return;
    }

    setFormState((prev) => ({ ...prev, status: 'submitting' }));

    try {
      const response = await fetch('/api/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          drill_key: formState.drill_key,
          minutes_spent: formState.minutes_spent,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Submission failed');
      }

      // Success
      setFormState({
        drill_key: 'two-columns',
        minutes_spent: 12,
        status: 'success',
      });
      setFieldErrors({});
      setTouched({ drill_key: false, minutes_spent: false });
      addToast('success', 'Drill completion saved.');

      // Trigger metrics refresh via custom event
      window.dispatchEvent(new CustomEvent('completion-saved'));
    } catch (error) {
      setFormState((prev) => ({ ...prev, status: 'error' }));
      addToast('error', error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    }
  };

  const isSubmitting = formState.status === 'submitting';

  return (
    <section id="completion" className="form-section section" aria-labelledby="form-title">
      <div className="container">
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />

        <div className="card form-card">
          <header className="form-header">
            <h2 id="form-title" className="form-title">
              Record Your Practice Progress
            </h2>
            <p className="form-subtitle">
              Completed a CSS Grid exercise? Submit your practice details below.
            </p>
          </header>

          <form onSubmit={handleSubmit} className="form-body" noValidate>
            <div className="form-group">
              <label htmlFor="drill-key" className="form-label">
                Drill Selection
              </label>
              <select
                id="drill-key"
                name="drill_key"
                value={formState.drill_key}
                onChange={handleDrillChange}
                onBlur={() => handleBlur('drill_key')}
                className={`form-select ${fieldErrors.drill_key ? 'error' : ''}`}
                disabled={isSubmitting}
                aria-invalid={fieldErrors.drill_key ? 'true' : 'false'}
                aria-describedby={fieldErrors.drill_key ? 'drill-key-error' : undefined}
              >
                {DRILL_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {DRILL_LABELS[key]}
                  </option>
                ))}
              </select>
              {fieldErrors.drill_key && (
                <p id="drill-key-error" className="form-error" role="alert">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {fieldErrors.drill_key}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="minutes-spent" className="form-label">
                Minutes Spent
              </label>
              <input
                type="number"
                id="minutes-spent"
                name="minutes_spent"
                value={formState.minutes_spent}
                onChange={handleMinutesChange}
                onBlur={() => handleBlur('minutes_spent')}
                min="1"
                max="60"
                step="1"
                inputMode="numeric"
                className={`form-input ${fieldErrors.minutes_spent ? 'error' : ''}`}
                disabled={isSubmitting}
                aria-invalid={fieldErrors.minutes_spent ? 'true' : 'false'}
                aria-describedby={fieldErrors.minutes_spent ? 'minutes-spent-error' : 'minutes-spent-hint'}
              />
              {!fieldErrors.minutes_spent && (
                <p id="minutes-spent-hint" className="form-hint">
                  Enter a whole number between 1 and 60 minutes
                </p>
              )}
              {fieldErrors.minutes_spent && (
                <p id="minutes-spent-error" className="form-error" role="alert">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {fieldErrors.minutes_spent}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full form-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner" aria-hidden="true"></span>
                  Saving...
                </>
              ) : (
                <>
                  Mark drill complete
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                    <polyline points="17 21 17 13 7 13 7 21" />
                    <polyline points="7 3 7 8 15 8" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
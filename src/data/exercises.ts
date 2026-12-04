/**
 * Exercise configuration data for Grid Practice Log
 */

import type { Exercise, DrillKey } from '@/types';

export const exercises: Exercise[] = [
  {
    key: 'two-columns',
    title: 'Two Columns',
    description: 'Learn how to divide a container into two equal columns using CSS Grid.',
    codeExample: `grid-template-columns: repeat(2, 1fr);`,
    gridConfig: {
      templateColumns: 'repeat(2, 1fr)',
      items: [
        { content: 'Column 1', className: 'grid-item-1' },
        { content: 'Column 2', className: 'grid-item-2' },
      ],
    },
  },
  {
    key: 'equal-cards',
    title: 'Equal Cards',
    description: 'Learn how to create multiple equally sized cards using CSS Grid.',
    codeExample: `grid-template-columns: repeat(3, 1fr);`,
    gridConfig: {
      templateColumns: 'repeat(3, 1fr)',
      items: [
        { content: 'Card 1', className: 'grid-item-1' },
        { content: 'Card 2', className: 'grid-item-2' },
        { content: 'Card 3', className: 'grid-item-3' },
        { content: 'Card 4', className: 'grid-item-4' },
        { content: 'Card 5', className: 'grid-item-5' },
        { content: 'Card 6', className: 'grid-item-6' },
      ],
    },
  },
  {
    key: 'full-width-item',
    title: 'Full Width Item',
    description: 'Learn how to make one grid item occupy the full width of the grid container.',
    codeExample: `grid-column: 1 / -1;`,
    gridConfig: {
      templateColumns: 'repeat(3, 1fr)',
      items: [
        { content: 'Full Width Header', className: 'grid-item-full', columnStart: 1, columnEnd: -1 },
        { content: 'Card 2', className: 'grid-item-2' },
        { content: 'Card 3', className: 'grid-item-3' },
        { content: 'Card 4', className: 'grid-item-4' },
      ],
    },
  },
];

export function getExerciseByKey(key: DrillKey): Exercise | undefined {
  return exercises.find((ex) => ex.key === key);
}

export const DRILL_KEYS: DrillKey[] = ['two-columns', 'equal-cards', 'full-width-item'];

export const DRILL_LABELS: Record<DrillKey, string> = {
  'two-columns': 'Two Columns',
  'equal-cards': 'Equal Cards',
  'full-width-item': 'Full Width Item',
};

const VALID_DRILL_KEYS: DrillKey[] = ['two-columns', 'equal-cards', 'full-width-item'];
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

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
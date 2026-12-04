/**
 * Grid Preview Component
 * Renders a live CSS Grid demonstration based on configuration
 */

'use client';

import type { GridConfig } from '@/types';

interface GridPreviewProps {
  config: GridConfig;
  className?: string;
}

export default function GridPreview({ config, className = '' }: GridPreviewProps) {
  const { templateColumns, templateRows, items } = config;

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: templateColumns,
    gridTemplateRows: templateRows,
    gap: '8px',
    minHeight: '120px',
  };

  return (
    <div className={`grid-preview ${className}`} role="img" aria-label="CSS Grid visual demonstration">
      <div className="grid-container" style={gridStyle}>
        {items.map((item, index) => {
          const itemStyle: React.CSSProperties = {};

          if (item.columnStart !== undefined) {
            itemStyle.gridColumnStart = item.columnStart;
          }
          if (item.columnEnd !== undefined) {
            itemStyle.gridColumnEnd = item.columnEnd;
          }
          if (item.rowStart !== undefined) {
            itemStyle.gridRowStart = item.rowStart;
          }
          if (item.rowEnd !== undefined) {
            itemStyle.gridRowEnd = item.rowEnd;
          }

          return (
            <div
              key={index}
              className={`grid-item ${item.className || ''}`}
              style={itemStyle}
            >
              {item.content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
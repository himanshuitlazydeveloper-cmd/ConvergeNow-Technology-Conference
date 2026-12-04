import { Drill } from '@/types'

export const drills: Drill[] = [
  {
    key: 'two-columns',
    title: 'Two Columns',
    description: 'Learn to create a classic two-column layout using CSS Grid. This is one of the most common patterns in web design, perfect for content-sidebar layouts.',
    cssExample: `.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.sidebar {
  background: #f1f5f9;
  padding: 1.5rem;
  border-radius: 0.5rem;
}

.content {
  background: #f1f5f9;
  padding: 1.5rem;
  border-radius: 0.5rem;
}`,
    previewHtml: `<div class="grid-preview two-columns">
  <div class="preview-item sidebar">Sidebar</div>
  <div class="preview-item content">Main Content</div>
</div>`,
    previewCss: `.grid-preview.two-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.grid-preview.two-columns .preview-item {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
  padding: 2rem;
  border-radius: 0.5rem;
  text-align: center;
  font-weight: 500;
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}`,
  },
  {
    key: 'equal-cards',
    title: 'Equal Cards',
    description: 'Create a responsive grid of equal-sized cards that automatically adjust to the container width. Perfect for product grids, article listings, or portfolio items.',
    cssExample: `.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}`,
    previewHtml: `<div class="grid-preview equal-cards">
  <div class="preview-card">Card 1</div>
  <div class="preview-card">Card 2</div>
  <div class="preview-card">Card 3</div>
  <div class="preview-card">Card 4</div>
</div>`,
    previewCss: `.grid-preview.equal-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.grid-preview.equal-cards .preview-card {
  background: linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  text-align: center;
  font-weight: 500;
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}`,
  },
  {
    key: 'full-width-item',
    title: 'Full Width Item',
    description: 'Learn how to make a specific grid item span the full width of the container. Useful for headers, footers, featured content, or breaking out of the grid pattern.',
    cssExample: `.grid-layout {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.featured {
  grid-column: 1 / -1;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
}

.sidebar {
  background: #f1f5f9;
}

.content {
  background: #f1f5f9;
}`,
    previewHtml: `<div class="grid-preview full-width-item">
  <div class="preview-item featured">Featured Content (Full Width)</div>
  <div class="preview-item sidebar">Sidebar</div>
  <div class="preview-item content">Main Content</div>
  <div class="preview-item sidebar">Extra Info</div>
</div>`,
    previewCss: `.grid-preview.full-width-item {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.grid-preview.full-width-item .preview-item {
  background: linear-gradient(135deg, #16a34a 0%, #22c55e 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  text-align: center;
  font-weight: 500;
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.grid-preview.full-width-item .preview-item.featured {
  grid-column: 1 / -1;
  background: linear-gradient(135deg, #f59e0b 0%, #f97316 100%);
  min-height: 80px;
}`,
  },
]

export function getDrillByKey(key: Drill['key']): Drill | undefined {
  return drills.find(d => d.key === key)
}
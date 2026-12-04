# DESIGN SPECIFICATION
## Grid Practice Log - Project D12-010

---

## Design Philosophy
**Modern Educational SaaS Aesthetic** — Clean, professional, trustworthy. The design communicates competence and clarity, essential for a learning platform. Every visual decision serves the educational purpose.

---

## Color Palette

### Primary Colors (Dark Theme Base)
```css
/* Background Layers */
--color-bg-deep: #060910;        /* Deepest background */
--color-bg: #0a0f1a;              /* Main background */
--color-bg-elevated: #111827;     /* Cards, elevated surfaces */
--color-surface: #1e293b;         /* Form inputs, modals */
--color-border: #334155;          /* Subtle borders */

/* Brand Colors */
--color-primary: #8b5cf6;         /* Violet - primary actions */
--color-primary-hover: #7c3aed;   /* Hover state */
--color-primary-light: #a78bfa;   /* Light variant */
--color-primary-glow: rgba(139, 92, 246, 0.4);

--color-secondary: #22d3ee;       /* Cyan - secondary accents */
--color-secondary-hover: #06b6d4;
--color-secondary-glow: rgba(34, 211, 238, 0.3);

--color-accent: #3b82f6;          /* Blue - links, info */

/* Semantic Colors */
--color-success: #22c55e;         /* Green - success states */
--color-success-glow: rgba(34, 197, 94, 0.3);
--color-warning: #f59e0b;         /* Amber - warnings */
--color-error: #ef4444;           /* Red - errors */
--color-error-glow: rgba(239, 68, 68, 0.3);

/* Text Colors */
--color-text: #f1f5f9;            /* Primary text */
--color-text-muted: #94a3b8;      /* Secondary text */
--color-text-subtle: #64748b;     /* Tertiary/muted text */
--color-text-inverse: #0f172a;    /* Text on colored backgrounds */
```

### Gradient System
```css
--gradient-primary: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
--gradient-secondary: linear-gradient(135deg, #22d3ee 0%, #8b5cf6 100%);
--gradient-hero: radial-gradient(ellipse 80% 50% at 50% -20%, rgba(139, 92, 246, 0.25), transparent 70%), 
                 radial-gradient(ellipse 60% 40% at 80% 100%, rgba(34, 211, 238, 0.15), transparent 60%),
                 linear-gradient(180deg, #060910 0%, #0a0f1a 100%);
--gradient-card: linear-gradient(145deg, rgba(30, 41, 59, 0.8) 0%, rgba(17, 24, 39, 0.9) 100%);
--gradient-border: linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(34, 211, 238, 0.2));
```

---

## Typography

### Font Stack
```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--font-display: 'Cal Sans', 'Inter', -apple-system, sans-serif;  /* Optional display font */
--font-mono: 'JetBrains Mono', 'Fira Code', 'SF Mono', monospace;
```

### Type Scale
| Token | Size | Line Height | Weight | Use Case |
|-------|------|-------------|--------|----------|
| `--text-display` | clamp(2.5rem, 5vw, 4rem) | 1.1 | 700 | Hero headline |
| `--text-h1` | clamp(2rem, 4vw, 3rem) | 1.2 | 700 | Page titles |
| `--text-h2` | clamp(1.5rem, 3vw, 2.25rem) | 1.3 | 600 | Section headings |
| `--text-h3` | 1.25rem | 1.4 | 600 | Card titles |
| `--text-lg` | 1.125rem | 1.6 | 400 | Body large |
| `--text-base` | 1rem | 1.6 | 400 | Body default |
| `--text-sm` | 0.875rem | 1.5 | 400 | Body small |
| `--text-xs` | 0.75rem | 1.5 | 500 | Labels, captions |
| `--text-code` | 0.875rem | 1.6 | 400 | Code snippets |

---

## Spacing System (8px Base Unit)

| Token | Value | Use Case |
|-------|-------|----------|
| `--space-1` | 4px | Micro spacing |
| `--space-2` | 8px | Tight spacing |
| `--space-3` | 12px | Small gaps |
| `--space-4` | 16px | Standard spacing |
| `--space-5` | 20px | Medium spacing |
| `--space-6` | 24px | Large spacing |
| `--space-8` | 32px | Section padding |
| `--space-10` | 40px | Large section padding |
| `--space-12` | 48px | Extra large |
| `--space-16` | 64px | Hero spacing |

---

## Border Radius
| Token | Value | Use Case |
|-------|-------|----------|
| `--radius-sm` | 6px | Buttons, badges |
| `--radius-md` | 8px | Inputs, small cards |
| `--radius-lg` | 12px | Standard cards |
| `--radius-xl` | 16px | Large cards, modals |
| `--radius-2xl` | 24px | Hero elements |
| `--radius-full` | 9999px | Pills, avatars |

---

## Shadows & Elevation
```css
/* Layer 1 - Subtle */
--shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.3);
--shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.3);

/* Layer 2 - Cards */
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.35);
--shadow-card: 0 8px 24px rgba(0, 0, 0, 0.4), 0 0 1px rgba(255, 255, 255, 0.05);

/* Layer 3 - Elevated */
--shadow-lg: 0 16px 48px rgba(0, 0, 0, 0.45);
--shadow-xl: 0 24px 64px rgba(0, 0, 0, 0.5);

/* Glow Shadows */
--shadow-glow-primary: 0 0 24px rgba(139, 92, 246, 0.25);
--shadow-glow-secondary: 0 0 24px rgba(34, 211, 238, 0.2);
--shadow-glow-success: 0 0 24px rgba(34, 197, 94, 0.2);
```

---

## Component Design

### 1. Navigation Bar
- Fixed top, backdrop blur
- Height: 64px desktop, 56px mobile
- Logo: "Grid Practice Log" with gradient text
- Links: Exercises, Progress (scroll anchors)
- Mobile: Hamburger menu with slide-down panel

### 2. Hero Section (Introduction)
- Min-height: 90vh
- Gradient background with subtle grid pattern overlay
- Centered content, max-width 800px
- Headline: "Master CSS Grid Through Practice" (display size)
- Subheadline: Descriptive text (text-lg)
- CSS Grid Illustration: Animated 3x3 grid with highlighted tracks
- CTA Button: "Start Practicing" → scrolls to exercises
- Scroll indicator: Animated chevron

### 3. Exercise Cards
**Layout:** Responsive grid (1 col mobile, 2 col tablet, 3 col desktop)
**Card Structure:**
```
┌─────────────────────────────────┐
│  Exercise Title                 │  ← Gradient accent top border (3px)
│  ─────────────────────────────  │
│  Description text               │
│                                 │
│  ┌─────────────────────────┐   │
│  │  Code Example           │   │  ← Dark code block
│  │  grid-template-columns: │   │
│  │    repeat(2, 1fr);      │   │
│  └─────────────────────────┘   │
│                                 │
│  ┌─────────────────────────┐   │
│  │  LIVE GRID PREVIEW      │   │  ← Interactive demo
│  │  [Visual grid demo]     │   │
│  └─────────────────────────┘   │
│                                 │
│  [Mark Complete Button]        │  ← Primary button
└─────────────────────────────────┘
```

**Visual Details:**
- Background: `--color-bg-elevated` with `--gradient-card`
- Border: 1px solid `--color-border`, top border: 3px solid `--color-primary`
- Hover: Border color shifts to `--color-primary`, subtle lift (translateY(-4px)), glow shadow
- Transition: 300ms ease
- Grid Preview: Actual CSS Grid rendering, not an image

### 4. Grid Preview Component
Each exercise shows a live CSS Grid demonstration:

**Two Columns:**
```
┌─────────────┬─────────────┐
│   Item 1    │   Item 2    │
│  (1fr)      │  (1fr)      │
└─────────────┴─────────────┘
```

**Equal Cards:**
```
┌─────────┬─────────┬─────────┐
│ Item 1  │ Item 2  │ Item 3  │
│ (1fr)   │ (1fr)   │ (1fr)   │
├─────────┼─────────┼─────────┤
│ Item 4  │ Item 5  │ Item 6  │
│ (1fr)   │ (1fr)   │ (1fr)   │
└─────────┴─────────┴─────────┘
```

**Full Width Item:**
```
┌─────────────────────────────┐
│     Full Width Item         │  ← grid-column: 1 / -1
│     (spans all columns)     │
├─────────┬─────────┬─────────┤
│ Item 2  │ Item 3  │ Item 4  │
└─────────┴─────────┴─────────┘
```

**Styling:**
- Grid container: `--color-surface` background
- Grid items: `--color-primary` background with `--color-text` text
- Gap: 8px
- Padding: 12px
- Border radius: 8px
- Font: mono, 0.75rem
- Subtle animation on load (staggered fade-in)

### 5. Completion Form
**Layout:** Centered card, max-width 480px
```
┌─────────────────────────────────┐
│  Record Your Practice Progress  │  ← H2
│  Completed a CSS Grid exercise? │  ← Muted text
│  Submit your practice details.  │
│  ─────────────────────────────  │
│  Drill Selection          ▼     │  ← Select dropdown
│  ┌─────────────────────────┐   │
│  │ two-columns          ▼  │   │
│  └─────────────────────────┘   │
│                                 │
│  Minutes Spent                │  ← Label
│  ┌─────────────────────────┐   │
│  │ 12                      │   │  ← Number input
│  └─────────────────────────┘   │
│  [Helper: 1-60 minutes]        │
│                                 │
│  [Mark drill complete]         │  ← Primary button, full width
│                                 │
│  [Error/Success toast area]    │
└─────────────────────────────────┘
```

**Interactions:**
- Drill pre-selected when coming from exercise card
- Real-time validation (green check / red error)
- Button disabled during submit
- Success: Green toast "Drill completion saved.", form reset, metrics refresh
- Error: Red toast with specific message, form retains input

### 6. Metrics Dashboard
**Layout:** Three metric cards in responsive grid
```
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Saved Records│ │ By Drill     │ │ Avg Time     │
│      42      │ │              │ │              │
│  completions │ │ two-col: 15  │ │ two-col: 12m │
│              │ │ equal: 18    │ │ equal: 18m   │
│              │ │ full: 9      │ │ full: 8m     │
└──────────────┘ └──────────────┘ └──────────────┘
```

**Empty State:**
- Shows "No data yet" with friendly illustration
- CTA to try exercises

### 7. Footer
- Minimal: Copyright, links to GitHub, privacy
- Background: `--color-bg-deep`
- Border top: 1px solid `--color-border`

---

## Animations & Transitions

### Timing Functions
```css
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
```

### Key Animations
| Animation | Duration | Trigger |
|-----------|----------|---------|
| Fade in up | 600ms | Page load, scroll reveal |
| Stagger children | 100ms delay | Grid items, metric cards |
| Button hover lift | 200ms | Hover |
| Card hover glow | 300ms | Hover |
| Form input focus | 150ms | Focus |
| Toast slide in | 300ms | Success/error |
| Grid item appear | 400ms stagger | Preview load |
| Scroll indicator bounce | 2s infinite | Hero |

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 640px | Single column, stacked cards, full-width buttons |
| Tablet | 640px - 1023px | 2-column exercise grid, side-by-side form fields |
| Desktop | 1024px - 1279px | 3-column exercise grid, full layout |
| Large | ≥ 1280px | Max-width containers, generous spacing |

### Container Widths
```css
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-2xl: 1400px;
```

---

## Accessibility Checklist

- [ ] Semantic HTML5 elements (header, main, section, article, footer)
- [ ] Heading hierarchy (h1 → h2 → h3)
- [ ] Color contrast ratios (WCAG AA: 4.5:1 normal, 3:1 large)
- [ ] Focus visible states (3px solid --color-secondary)
- [ ] Keyboard navigation (Tab order, skip links)
- [ ] ARIA labels on icon-only buttons
- [ ] Form labels associated with inputs
- [ ] Error messages announced (role="alert")
- [ ] Live regions for dynamic content
- [ ] Reduced motion support
- [ ] Alt text for decorative images (empty alt="" for pure decoration)

---

## Asset Requirements

### Favicon
- 32x32, 16x16, 180x180 (apple-touch-icon)
- SVG version for modern browsers
- Theme: Grid pattern with violet/cyan

### Illustrations (Optional Enhancement)
- Hero grid illustration (SVG, animated)
- Empty state illustration (SVG)
- Error state illustration (SVG)

---

## Design Handoff Notes

1. **CSS Grid is the hero** — The visual demonstrations must use real CSS Grid, not images
2. **Code blocks** — Use monospace font, syntax highlighting (violet for keywords, cyan for values)
3. **Interactive states** — Every clickable element needs hover, focus, active, disabled states
4. **Loading states** — Button spinners, skeleton screens for metrics
5. **Error boundaries** — Graceful degradation if DB unavailable
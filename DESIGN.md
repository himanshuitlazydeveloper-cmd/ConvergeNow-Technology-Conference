# Design Specification: Grid Practice Log (D12-010)

## 1. Design Philosophy

### 1.1 Principles
- **Clarity First**: Educational content takes precedence over visual flair
- **Progressive Disclosure**: Show code examples on demand, not by default
- **Immediate Feedback**: Visual responses to all user actions
- **Consistency**: Uniform spacing, typography, and interaction patterns
- **Accessibility**: Inclusive design from the ground up

### 1.2 Visual Identity
- **Brand**: Professional, modern, trustworthy educational platform
- **Tone**: Encouraging, clear, technically precise
- **Audience**: Developers and students learning CSS Grid

## 2. Color Palette

### 2.1 Primary Colors
| Role | Light Mode | Dark Mode | Hex | Usage |
|------|------------|-----------|-----|-------|
| Primary | Indigo 600 | Indigo 500 | `#4F46E5` / `#6366F1` | CTAs, links, active states |
| Secondary | Sky 600 | Sky 500 | `#0284C7` / `#38BDF8` | Secondary actions, accents |
| Background | Slate 50 | Slate 950 | `#F8FAFC` / `#020617` | Page background |
| Card | White | Slate 800 | `#FFFFFF` / `#1E293B` | Card surfaces |
| Text | Slate 900 | Slate 50 | `#0F172A` / `#F8FAFC` | Primary text |
| Success | Green 600 | Green 500 | `#16A34A` / `#22C55E` | Success states, completions |
| Error | Red 600 | Red 500 | `#DC2626` / `#EF4444` | Errors, destructive actions |

### 2.2 Semantic Color Mappings
```css
/* Light mode defaults */
--color-primary: #4F46E5;
--color-secondary: #0EA5E9;
--color-background: #F8FAFC;
--color-card: #FFFFFF;
--color-text: #0F172A;
--color-success: #16A34A;
--color-error: #DC2626;

/* Dark mode overrides */
.dark {
  --color-primary: #6366F1;
  --color-secondary: #38BDF8;
  --color-background: #020617;
  --color-card: #1E293B;
  --color-text: #F8FAFC;
  --color-success: #22C55E;
  --color-error: #EF4444;
}
```

### 2.3 Usage Guidelines
- **Primary**: Primary buttons, active navigation, key metrics
- **Secondary**: Secondary buttons, hover states, info accents
- **Success**: Completed drill badges, success toasts, positive metrics
- **Error**: Validation errors, error toasts, destructive actions
- **Text/Background**: 4.5:1 minimum contrast ratio maintained

## 3. Typography

### 3.1 Font Families
| Family | Purpose | Fallback |
|--------|---------|----------|
| **Inter** | UI text, headings, body | system-ui, sans-serif |
| **JetBrains Mono** | Code blocks, numbers, technical data | monospace |

### 3.2 Type Scale
| Element | Size | Weight | Line Height | Letter Spacing |
|---------|------|--------|-------------|----------------|
| H1 (Hero) | 3.5rem / 56px | 700 | 1.1 | -0.02em |
| H2 (Section) | 2.25rem / 36px | 700 | 1.2 | -0.01em |
| H3 (Card Title) | 1.125rem / 18px | 600 | 1.4 | 0 |
| Body Large | 1.125rem / 18px | 400 | 1.7 | 0 |
| Body | 1rem / 16px | 400 | 1.6 | 0 |
| Body Small | 0.875rem / 14px | 400 | 1.5 | 0 |
| Caption | 0.75rem / 12px | 500 | 1.4 | 0.01em |
| Code | 0.875rem / 14px | 400 | 1.7 | 0 |

### 3.3 Responsive Typography
```css
/* Mobile first, scale up at breakpoints */
h1 { @apply text-4xl sm:text-5xl lg:text-6xl; }
h2 { @apply text-3xl sm:text-4xl; }
h3 { @apply text-lg; }
```

## 4. Spacing System

### 4.1 Base Unit: 4px (0.25rem)
All spacing values are multiples of 4px.

### 4.2 Spacing Scale
| Token | Value | Usage |
|-------|-------|-------|
| space-1 | 4px | Icon gaps, tight spacing |
| space-2 | 8px | Form field gaps, button padding |
| space-3 | 12px | Card internal padding (sm) |
| space-4 | 16px | Standard padding, margins |
| space-5 | 20px | Section element gaps |
| space-6 | 24px | Card padding (md), section gaps |
| space-8 | 32px | Section padding, card gaps |
| space-10 | 40px | Large section gaps |
| space-12 | 48px | Page section padding |
| space-16 | 64px | Hero section padding |

### 4.3 Layout Constraints
- **Max Content Width**: 80rem (1280px) - `max-w-7xl`
- **Container Padding**: 1rem (mobile), 1.5rem (tablet), 2rem (desktop)
- **Grid Gap**: 1.5rem (24px) standard, 1rem (16px) compact

## 5. Component Design

### 5.1 Buttons
```css
/* Variants */
Primary: bg-primary-600 text-white hover:bg-primary-700
Secondary: bg-secondary-600 text-white hover:bg-secondary-700
Outline: border-2 border-primary-600 text-primary-600 hover:bg-primary-50
Ghost: text-primary-600 hover:bg-primary-50
Destructive: bg-red-600 text-white hover:bg-red-700

/* Sizes */
Small: px-3 py-1.5 text-sm
Medium: px-4 py-2 text-base
Large: px-6 py-3 text-lg

/* States */
Focus: ring-2 ring-offset-2 ring-primary-500
Disabled: opacity-50 cursor-not-allowed
Loading: spinner icon, disabled
```

### 5.2 Cards
```css
/* Variants */
Default: bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700
Outlined: bg-transparent border-2 border-slate-300 dark:border-slate-600
Elevated: bg-white dark:bg-slate-800 shadow-lg

/* Padding */
None: p-0
Small: p-4
Medium: p-6 (default)
Large: p-8

/* Border Radius */
Standard: rounded-xl (12px)
```

### 5.3 Form Controls
```css
/* Input, Select */
Base: w-full px-4 py-2.5 rounded-lg border
      bg-white dark:bg-slate-800
      text-slate-900 dark:text-slate-100
      placeholder-slate-400

Focus: ring-2 ring-primary-500 border-transparent
Error: border-red-500 focus:ring-red-500
Disabled: opacity-50 cursor-not-allowed

/* Label */
Block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5

/* Error Message */
mt-1.5 text-sm text-red-600 dark:text-red-400

/* Helper Text */
mt-1.5 text-sm text-slate-500 dark:text-slate-400
```

### 5.4 Code Blocks
```css
Container: rounded-lg overflow-hidden bg-slate-900/95 border border-slate-700
Header: px-4 py-2 bg-slate-950 border-b border-slate-700
Content: padding 1rem, font-size 0.875rem, line-height 1.7
Font: "JetBrains Mono", "Fira Code", monospace
Theme: atomDark (dark optimized)
Line Numbers: border-l-2 border-slate-700 pl-4
Copy Button: opacity-0 group-hover:opacity-100
```

### 5.5 Grid Previews
```css
Container: aspect-video min-h-[180px] rounded-lg border border-slate-200 dark:border-slate-700
Background: bg-slate-50 dark:bg-slate-800
Items: Actual CSS Grid rendering via dangerouslySetInnerHTML
Styles: Injected via <style> tag for live preview accuracy
```

### 5.6 Toast Notifications
```css
Position: Fixed top-4 right-4 z-50
Width: max-w-sm
Animation: slideDown 0.3s ease-out
Auto-dismiss: 5 seconds

Success: bg-green-50 text-green-800 border-green-200
Error: bg-red-50 text-red-800 border-red-200
Info: bg-blue-50 text-blue-800 border-blue-200

Icon: CheckCircle2 / X / Info (20px)
Action: Dismiss button
```

### 5.7 Charts (Recharts)
```css
Colors: Primary #4F46E5, Secondary #0EA5E9, Success #16A34A
Grid: stroke-dasharray 3 3, color #e2e8f0
Axes: Font size 12, color #64748b
Tooltip: Dark theme (#1e293b bg, #f1f5f9 text)
Legend: Bottom, horizontal, interactive
Responsive: ResponsiveContainer 100% width
```

## 6. Layout Structure

### 6.1 Page Anatomy
```
┌─────────────────────────────────────┐
│ Header (fixed, 64px)                │
│ ├─ Logo + Name                      │
│ ├─ Nav Links (desktop)              │
│ └─ Theme Toggle + Mobile Menu       │
├─────────────────────────────────────┤
│ Main (pt-16)                        │
│ ├─ Hero Section                     │
│ ├─ Drills Section (#drills)         │
│ ├─ Form Section (#form)             │
│ └─ Dashboard Section (#dashboard)   │
├─────────────────────────────────────┤
│ Footer                              │
│ ├─ Brand + Description              │
│ ├─ Product Links                    │
│ ├─ External Resources               │
│ ├─ Social/Contact Links             │
│ └─ Copyright + Credits              │
└─────────────────────────────────────┘
```

### 6.2 Responsive Breakpoints
| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 640px | Single column, hamburger menu, stacked cards |
| Tablet | 640-1023px | 2-column drill grid, visible nav |
| Desktop | ≥ 1024px | 3-column drill grid, full nav, side-by-side charts |

### 6.3 Section Details

#### Hero Section
- Centered content, max-width 2xl
- Gradient background orbs (primary/secondary)
- Benefit cards in 1/2/4 column grid
- Dual CTA buttons (primary + outline)

#### Drills Section
- Section header (H2 + description)
- 3-column card grid (1/2/3 columns responsive)
- Each card: preview → code → action button

#### Form Section
- Centered card, max-width md
- Two fields: Select + Number Input
- Full-width submit button
- Cancel link when opened from drill

#### Dashboard Section
- Header with title + refresh button
- 3 metric cards (records, time, drills)
- 2-column chart grid (completions + avg time)
- Distribution pie chart + stats table
- Recent completions data table

## 7. Interaction Design

### 7.1 Micro-interactions
| Trigger | Response | Duration |
|---------|----------|----------|
| Button hover | Background color shift | 200ms |
| Button press | Scale 0.98 | 100ms |
| Card hover | Shadow increase, translateY -2px | 200ms |
| Code toggle | Slide down/up | 300ms |
| Toast appear | Slide down + fade | 300ms |
| Toast dismiss | Fade out | 200ms |
| Theme toggle | Color transition | 200ms |
| Form error | Shake + color change | 300ms |
| Chart load | Bar grow animation | 500ms |

### 7.2 Form Interactions
1. **Field Focus**: Ring appears, border hides
2. **Validation Error**: Red border, error message appears
3. **Error Clear**: On input, error clears immediately
4. **Submit**: Button disabled, spinner shows
5. **Success**: Toast appears, form resets, dashboard refreshes
6. **Error**: Toast appears, button re-enabled

### 7.3 Drill Card Interactions
1. **Default**: Preview visible, code hidden
2. **Show Code**: Button toggles code block visibility
3. **Copy Code**: Toast confirms copy
4. **Complete**: Button triggers form with drill pre-selected
5. **Completed State**: Button disabled, shows checkmark

## 8. Dark Mode Design

### 8.1 Color Transformations
| Element | Light | Dark |
|---------|-------|------|
| Page Background | `#F8FAFC` | `#020617` |
| Card Background | `#FFFFFF` | `#1E293B` |
| Primary Text | `#0F172A` | `#F8FAFC` |
| Secondary Text | `#64748B` | `#94A3B8` |
| Borders | `#E2E8F0` | `#334155` |
| Input Background | `#FFFFFF` | `#1E293B` |
| Code Background | `#0F172A` | `#020617` |
| Chart Grid | `#E2E8F0` | `#334155` |

### 8.2 Implementation
- CSS `dark:` variant classes (Tailwind)
- `class` strategy on `<html>` element
- localStorage persistence
- System preference detection on first load

## 9. Iconography

### 9.1 Icon Library: Lucide React
- Consistent 24x24 base size
- 2px stroke weight
- Rounded caps and joins

### 9.2 Key Icons
| Icon | Usage |
|------|-------|
| `Code2` | Logo, brand |
| `Menu` / `X` | Mobile navigation |
| `Sun` / `Moon` | Theme toggle |
| `ArrowRight` | CTA buttons |
| `Zap` | Interactive learning |
| `BookOpen` | Worked examples |
| `TrendingUp` | Progress tracking |
| `Target` | Real-world patterns |
| `CheckCircle2` | Completion, success |
| `Loader2` | Loading states |
| `RefreshCw` | Refresh actions |
| `Database` | Records metric |
| `Clock` | Time metrics |
| `BarChart2` | Dashboard, charts |
| `PieChart` | Distribution chart |
| `Github` / `Twitter` / `Linkedin` / `Mail` | Footer links |

## 10. Accessibility Design

### 10.1 Color Contrast
- All text: ≥ 4.5:1 (AA)
- Large text: ≥ 3:1 (AA)
- UI components: ≥ 3:1 (AA)

### 10.2 Focus Management
- Visible focus rings on all interactive elements
- Logical tab order
- Skip to main content link
- Focus trapped in modals (if any)

### 10.3 Screen Readers
- Semantic HTML5 elements
- ARIA labels on icon-only buttons
- Live regions for toast notifications
- Form labels properly associated
- Error messages linked via `aria-describedby`

### 10.4 Keyboard Navigation
- All interactive elements reachable
- Enter/Space activates buttons
- Arrow keys for select options
- Escape dismisses toasts

## 11. Animation Guidelines

### 11.1 Principles
- **Purposeful**: Every animation communicates state change
- **Performant**: Transform/opacity only, no layout thrashing
- **Respectful**: Honor `prefers-reduced-motion`
- **Consistent**: Standardized durations and easings

### 11.2 Standard Durations
- Fast: 150ms (micro-interactions)
- Normal: 200-300ms (state changes)
- Slow: 500ms (page transitions, chart animations)

### 11.3 Standard Easings
- Ease-out: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` - entering
- Ease-in-out: `cubic-bezier(0.42, 0, 0.58, 1)` - toggling

## 12. Asset Specifications

### 12.1 Logo
- **Format**: SVG (scalable)
- **Mark**: Grid pattern with 3 columns, 3 rows
- **Colors**: Primary indigo background, white grid lines
- **Sizes**: 32x32 (favicon), 64x64 (header), 192x192 (PWA)

### 12.2 Favicon
- **Files**: `/icon.svg`, `/favicon.ico`, `/apple-touch-icon.png`
- **Manifest**: `/manifest.json` with PWA configuration

### 12.3 Code Fonts
- **Primary**: JetBrains Mono (via `next/font`)
- **Fallback**: Fira Code, Monaco, Consolas, monospace
- **Loading**: Preload, display: swap

## 13. Design Tokens Summary

```json
{
  "colors": {
    "primary": { "50": "#EEF2FF", ..., "950": "#1E1B4B" },
    "secondary": { "50": "#F0F9FF", ..., "950": "#082F49" },
    "semantic": {
      "background": "#F8FAFC",
      "card": "#FFFFFF",
      "text": "#0F172A",
      "success": "#16A34A",
      "error": "#DC2626"
    }
  },
  "spacing": { "base": "4px", "scale": [1,2,3,4,5,6,8,10,12,16] },
  "typography": {
    "families": { "sans": "Inter", "mono": "JetBrains Mono" },
    "scale": { "h1": "3.5rem", "h2": "2.25rem", "h3": "1.125rem", "body": "1rem", "small": "0.875rem" }
  },
  "borderRadius": { "sm": "4px", "md": "8px", "lg": "12px", "xl": "16px", "full": "9999px" },
  "shadows": { "sm": "0 1px 2px", "md": "0 4px 6px", "lg": "0 10px 15px", "xl": "0 20px 25px" },
  "transitions": { "fast": "150ms", "normal": "200ms", "slow": "300ms" }
}
```
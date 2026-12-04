# IMPLEMENTATION PLAN
## Grid Practice Log - Project D12-010

---

## Phase Overview

| Phase | Description | Duration | Status |
|-------|-------------|----------|--------|
| 1 | Project Setup & Configuration | 30 min | ✅ Planned |
| 2 | Database Schema & Connection | 20 min | ✅ Planned |
| 3 | Design System & Global Styles | 30 min | ✅ Planned |
| 4 | Landing Page - Hero Section | 30 min | ✅ Planned |
| 5 | Exercise Cards & Grid Previews | 45 min | ✅ Planned |
| 6 | Completion Form & Validation | 45 min | ✅ Planned |
| 7 | API Routes (Completions + Metrics) | 45 min | ✅ Planned |
| 8 | Metrics Dashboard | 30 min | ✅ Planned |
| 9 | Integration & Testing | 45 min | ✅ Planned |
| 10 | Deployment Preparation | 20 min | ✅ Planned |

**Total Estimated Time:** ~6 hours

---

## Phase 1: Project Setup & Configuration

### Tasks
- [ ] Initialize Next.js 14 project with TypeScript
- [ ] Install dependencies: `@neondatabase/serverless`, `ws`
- [ ] Configure ESLint, Prettier, TypeScript
- [ ] Set up project structure (folders, files)
- [ ] Create `.env.example` and `.gitignore`
- [ ] Configure `next.config.js`
- [ ] Verify dev server runs

### Files to Create
```
/workspace/app/
├── package.json
├── tsconfig.json
├── next.config.js
├── postcss.config.js
├── .eslintrc.json
├── .prettierrc
├── .gitignore
├── .env.example
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── api/
│   │       ├── completions/
│   │       │   └── route.ts
│   │       └── metrics/
│   │           └── route.ts
│   ├── components/
│   ├── lib/
│   └── types/
```

### Commands
```bash
npx create-next-app@latest . --typescript --tailwind=false --eslint --app --src-dir --import-alias "@/*" --use-npm
npm install @neondatabase/serverless ws
npm install -D @types/ws
```

---

## Phase 2: Database Schema & Connection

### Tasks
- [ ] Create Neon project and database
- [ ] Run schema SQL in Neon console
- [ ] Create `lib/db.ts` with Neon connection
- [ ] Create `lib/validation.ts` with server-side validators
- [ ] Create TypeScript types in `types/index.ts`
- [ ] Test database connection

### Database Schema (Run in Neon SQL Editor)
```sql
CREATE TABLE IF NOT EXISTS grid_completions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    drill_key TEXT NOT NULL,
    minutes_spent INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT valid_drill_key CHECK (
        drill_key IN (
            'two-columns',
            'equal-cards',
            'full-width-item'
        )
    ),
    CONSTRAINT valid_minutes CHECK (
        minutes_spent BETWEEN 1 AND 60
    )
);

CREATE INDEX IF NOT EXISTS idx_grid_completions_drill_key 
    ON grid_completions(drill_key);
CREATE INDEX IF NOT EXISTS idx_grid_completions_created_at 
    ON grid_completions(created_at DESC);
```

### Files to Create
- `src/lib/db.ts` — Neon connection
- `src/lib/validation.ts` — Validation functions
- `src/types/index.ts` — TypeScript interfaces

---

## Phase 3: Design System & Global Styles

### Tasks
- [ ] Define CSS custom properties (design tokens)
- [ ] Create global reset and base styles
- [ ] Define utility classes
- [ ] Set up font loading (Inter + JetBrains Mono)
- [ ] Configure reduced motion support
- [ ] Test design tokens in browser

### Files to Create/Modify
- `src/app/globals.css` — Complete design system

### Key Design Tokens (from DESIGN.md)
- Colors, spacing, typography, shadows, radius, transitions
- All as CSS custom properties

---

## Phase 4: Landing Page - Hero Section

### Tasks
- [ ] Create `Hero` component
- [ ] Implement animated CSS Grid background illustration
- [ ] Add "Start Practicing" button with smooth scroll
- [ ] Responsive typography with clamp()
- [ ] Accessibility: skip link, heading hierarchy

### Files to Create
- `src/components/Hero.tsx`
- `src/components/Navigation.tsx` (if needed)

### Component Interface
```typescript
interface HeroProps {
  onStartPracticing: () => void; // Scroll to exercises
}
```

---

## Phase 5: Exercise Cards & Grid Previews

### Tasks
- [ ] Create `GridPreview` component (reusable)
- [ ] Create `ExerciseCard` component
- [ ] Implement three exercise configurations
- [ ] Code block with syntax highlighting (CSS)
- [ ] "Mark Complete" button → scroll to form + pre-select drill
- [ ] Responsive grid layout (1/2/3 columns)
- [ ] Hover effects, animations

### Files to Create
- `src/components/GridPreview.tsx`
- `src/components/ExerciseCard.tsx`
- `src/components/CodeBlock.tsx` (optional)
- `src/data/exercises.ts` — Exercise configuration data

### Exercise Data Structure
```typescript
interface Exercise {
  key: 'two-columns' | 'equal-cards' | 'full-width-item';
  title: string;
  description: string;
  codeExample: string;
  gridConfig: GridConfig;
}
```

### Grid Preview Implementation
Each preview renders actual CSS Grid:
- Two Columns: `grid-template-columns: repeat(2, 1fr)` + 2 items
- Equal Cards: `grid-template-columns: repeat(3, 1fr)` + 6 items (2 rows)
- Full Width: `grid-template-columns: repeat(3, 1fr)` + 4 items, first spans full width

---

## Phase 6: Completion Form & Validation

### Tasks
- [ ] Create `CompletionForm` component
- [ ] Drill selection dropdown (pre-selectable via prop/URL)
- [ ] Minutes input with min/max/step validation
- [ ] Client-side validation with real-time feedback
- [ ] Submit handler with loading state
- [ ] Toast notifications (success/error)
- [ ] Form reset on success
- [ ] Disable button during submission
- [ ] Prevent double submission
- [ ] Accessibility: labels, aria-live, focus management

### Files to Create
- `src/components/CompletionForm.tsx`
- `src/components/Toast.tsx` (or use simple state)

### Form State
```typescript
interface FormState {
  drill_key: DrillKey;
  minutes_spent: number;
  status: 'idle' | 'submitting' | 'success' | 'error';
  errorMessage?: string;
}
```

### Validation Rules (Client)
- Drill key: required, must be one of three values
- Minutes: required, integer, 1-60
- Show inline errors
- Show success toast with exact message: "Drill completion saved."

---

## Phase 7: API Routes

### Tasks
- [ ] POST `/api/completions` — Handle form submission
- [ ] GET `/api/metrics` — Return dashboard data
- [ ] Server-side validation (reuse lib/validation.ts)
- [ ] Parameterized SQL queries
- [ ] Proper HTTP status codes
- [ ] Error handling with meaningful messages
- [ ] CORS/security headers

### Files to Create
- `src/app/api/completions/route.ts`
- `src/app/api/metrics/route.ts`

### POST /api/completions Logic
```typescript
1. Parse JSON body
2. Validate drill_key (enum check)
3. Validate minutes_spent (integer, 1-60)
4. If invalid → return 400 with field-specific error
5. INSERT INTO grid_completions (drill_key, minutes_spent) VALUES ($1, $2)
6. If DB error → return 500/400 with message
7. Return 201 with { success: true, message: "Drill completion saved." }
```

### GET /api/metrics Logic
```typescript
1. Execute 3 queries in parallel:
   - SELECT COUNT(*) FROM grid_completions
   - SELECT drill_key, COUNT(*) FROM grid_completions GROUP BY drill_key
   - SELECT drill_key, AVG(minutes_spent)::numeric(10,2) FROM grid_completions GROUP BY drill_key
2. Format response
3. Return 200 with metrics data
4. Handle empty results (return 0/empty arrays)
```

---

## Phase 8: Metrics Dashboard

### Tasks
- [ ] Create `MetricsDashboard` component
- [ ] Fetch data from `/api/metrics` on mount
- [ ] Refresh after successful form submission
- [ ] Display three metric cards
- [ ] Handle loading, empty, error states
- [ ] Responsive grid layout
- [ ] Number formatting (decimals for averages)

### Files to Create
- `src/components/MetricsDashboard.tsx`
- `src/components/MetricCard.tsx`

### Data Display
| Metric | Format |
|--------|--------|
| Total Records | Integer (e.g., "42") |
| Completions by Drill | List: "two-columns: 15" |
| Average Time | Decimal (1 place): "12.5 min" |

---

## Phase 9: Integration & Testing

### Tasks
- [ ] Wire all components in `page.tsx`
- [ ] Test complete user flows
- [ ] Validate all acceptance criteria
- [ ] Fix any bugs
- [ ] Cross-browser testing
- [ ] Mobile responsiveness testing
- [ ] Accessibility audit
- [ ] Performance check (Lighthouse)

### Test Cases (from PRD)
| Test | Input | Expected |
|------|-------|----------|
| Valid | two-columns, 12 | Success, DB insert, metrics update |
| Invalid minutes | two-columns, 0 | Validation error, no insert |
| Empty drill | "", 10 | Validation error |
| Empty minutes | two-columns, "" | Validation error |
| Minutes > 60 | two-columns, 61 | Validation error |
| Decimal minutes | two-columns, 12.5 | Validation error |
| Negative minutes | two-columns, -5 | Validation error |
| Invalid drill | "invalid", 10 | Validation error |
| DB failure | (simulate) | Graceful error |
| Double click | Rapid clicks | Single request |
| Mobile | < 640px | Responsive layout |
| Exercise selection | Click card button | Form pre-selects drill |

---

## Phase 10: Deployment Preparation

### Tasks
- [ ] Update `README.md` with full documentation
- [ ] Verify `.env.example` is complete
- [ ] Create database setup instructions
- [ ] Document local development steps
- [ ] Document build process
- [ ] Document Vercel deployment steps
- [ ] Run production build locally
- [ ] Verify no console errors
- [ ] Push to GitHub
- [ ] Deploy to Vercel
- [ ] Test production deployment

### Files to Finalize
- `README.md` — Complete with setup, deploy, db instructions
- `.env.example` — Template with DATABASE_URL
- `VERCEL_DEPLOYMENT.md` (optional) — Step-by-step

### Production Build Check
```bash
npm run build
# Must succeed with no errors
npm run start
# Test production server locally
```

---

## Risk Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| Neon connection fails | High | Test early, have fallback error UI |
| CSS Grid previews don't render | Medium | Test in multiple browsers early |
| Form validation mismatch | High | Share validation logic client/server |
| Build fails on Vercel | High | Test `npm run build` locally first |
| Mobile layout broken | Medium | Test responsive early and often |

---

## Definition of Done

- [ ] All 3 documentation files complete
- [ ] Next.js project runs locally (`npm run dev`)
- [ ] Hero section displays with animation
- [ ] 3 exercise cards render with live grid previews
- [ ] Clicking "Mark Complete" scrolls to form with correct drill selected
- [ ] Form submits successfully to Neon
- [ ] Server validation rejects invalid data
- [ ] Success message "Drill completion saved." displays
- [ ] Metrics dashboard shows real database data
- [ ] Metrics refresh after submission
- [ ] Responsive on mobile, tablet, desktop
- [ ] No console errors
- [ ] Production build succeeds
- [ ] Deployed to Vercel
- [ ] README.md complete
# SYSTEM ARCHITECTURE
## Grid Practice Log - Project D12-010

---

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                         │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                  Next.js React Application               │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │   │
│  │  │  Hero    │ │Exercise  │ │ Completion│ │  Metrics   │  │   │
│  │  │ Section  │ │  Cards   │ │   Form   │ │ Dashboard  │  │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └────────────┘  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                            │                                    │
│                    HTTP/HTTPS (REST)                            │
│                            ▼                                    │
└─────────────────────────────────────────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │   Vercel Edge   │
                    │   Network       │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
       ┌────────────┐ ┌────────────┐ ┌────────────┐
       │  API Route │ │  API Route │ │ Static     │
       │ /completions│ │ /metrics   │ │ Assets     │
       └─────┬──────┘ └─────┬──────┘ └────────────┘
             │              │
             ▼              ▼
       ┌────────────────────────────┐
       │     Neon PostgreSQL        │
       │    (Serverless DB)         │
       │                            │
       │  Table: grid_completions   │
       └────────────────────────────┘
```

---

## Component Architecture

### Frontend Component Tree
```
App (layout.tsx)
├── Navigation
├── Main
│   ├── Hero Section (Introduction)
│   ├── Exercises Section
│   │   ├── ExerciseCard (×3)
│   │   │   ├── Exercise Header
│   │   │   ├── CodeBlock
│   │   │   ├── GridPreview
│   │   │   └── MarkCompleteButton
│   │   └── ExerciseGrid (container)
│   ├── CompletionForm Section
│   │   ├── FormHeader
│   │   ├── DrillSelect
│   │   ├── MinutesInput
│   │   ├── SubmitButton
│   │   └── ToastNotifications
│   └── MetricsDashboard
│       ├── MetricCard: TotalRecords
│       ├── MetricCard: CompletionsByDrill
│       └── MetricCard: AverageTimeByDrill
└── Footer
```

### Data Flow

#### Form Submission Flow
```
User Input → Client Validation → POST /api/completions
                                    │
                                    ▼
                            Server Validation
                                    │
                    ┌───────────────┴───────────────┐
                    ▼                               ▼
              Valid                              Invalid
                    │                               │
                    ▼                               ▼
            SQL INSERT                      Error Response
            (Parameterized)                 (400 + details)
                    │                               │
                    ▼                               ▼
            Success Response                Display Error
            (201 + message)                      │
                    │                               │
                    ▼                               ▼
            Reset Form ←──────────────←  Retain Form Data
                    │
                    ▼
            Refresh Metrics (GET /api/metrics)
                    │
                    ▼
            Update Dashboard
```

#### Metrics Fetching Flow
```
Component Mount / Form Success → GET /api/metrics
                                    │
                                    ▼
                            Parallel SQL Queries
                                    │
                    ┌───────────────┼───────────────┐
                    ▼               ▼               ▼
            COUNT(*)          GROUP BY        GROUP BY
            (total)         drill_key       drill_key
                                    │
                    ▼               ▼               ▼
            JSON Response ←──────────────────────────
                                    │
                                    ▼
                            Update Dashboard State
```

---

## API Design

### POST `/api/completions`

**Request:**
```typescript
interface CompletionRequest {
  drill_key: 'two-columns' | 'equal-cards' | 'full-width-item';
  minutes_spent: number;
}
```

**Response (Success - 201):**
```typescript
interface CompletionSuccessResponse {
  success: true;
  message: 'Drill completion saved.';
}
```

**Response (Error - 400/500):**
```typescript
interface CompletionErrorResponse {
  success: false;
  error: string;
  field?: 'drill_key' | 'minutes_spent';
}
```

### GET `/api/metrics`

**Response (Success - 200):**
```typescript
interface MetricsResponse {
  totalRecords: number;
  completionsByDrill: Array<{
    drill_key: string;
    count: number;
  }>;
  averageTimeByDrill: Array<{
    drill_key: string;
    avg_minutes: number;
  }>;
}
```

---

## Database Schema

### Table: `grid_completions`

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

-- Indexes for query performance
CREATE INDEX IF NOT EXISTS idx_grid_completions_drill_key 
    ON grid_completions(drill_key);
CREATE INDEX IF NOT EXISTS idx_grid_completions_created_at 
    ON grid_completions(created_at DESC);
```

### Query Patterns

| Operation | Query | Index Used |
|-----------|-------|------------|
| Insert completion | `INSERT INTO grid_completions (drill_key, minutes_spent) VALUES ($1, $2)` | - |
| Total count | `SELECT COUNT(*) FROM grid_completions` | Seq scan (small table) |
| By drill | `SELECT drill_key, COUNT(*) FROM grid_completions GROUP BY drill_key` | `idx_drill_key` |
| Avg time | `SELECT drill_key, AVG(minutes_spent)::numeric(10,2) FROM grid_completions GROUP BY drill_key` | `idx_drill_key` |

---

## Security Architecture

### Data Protection
- **Database credentials:** Only in server environment variables (`DATABASE_URL`)
- **Client exposure:** Zero — API routes run server-side only
- **SQL Injection:** Prevented via parameterized queries (Neon driver)
- **Input Validation:** Server-side mandatory, client-side for UX

### Network Security
- **HTTPS:** Enforced by Vercel in production
- **CORS:** Next.js API routes same-origin by default
- **CSP:** Configured via Next.js headers

### Rate Limiting (Future Enhancement)
- Consider Vercel Edge Middleware for rate limiting
- 10 requests/minute per IP for `/api/completions`

---

## Error Handling Strategy

### Client-Side
```typescript
// Network errors → User-friendly message
// Validation errors → Field-level feedback
// Server errors (5xx) → "Something went wrong, please try again"
```

### Server-Side
```typescript
// Validation errors → 400 with field details
// DB constraint errors → 400 with specific message
// DB connection errors → 503 with retry guidance
// Unexpected errors → 500, logged for debugging
```

### Database Errors
```sql
-- Constraint violations return specific error codes
-- 23514: CHECK constraint violation (drill_key or minutes)
-- 23502: NOT NULL violation
-- 08006: Connection failure
```

---

## Performance Considerations

### Frontend
- **Code splitting:** Automatic via Next.js App Router
- **Static generation:** Landing page pre-rendered at build time
- **Font optimization:** `next/font` with `display: swap`
- **Image optimization:** Not needed (CSS-based visuals)
- **Bundle size:** Target < 100KB JS gzipped

### Backend
- **Connection pooling:** Neon handles automatically
- **Query optimization:** Simple queries, proper indexes
- **Response caching:** Metrics cached for 30s (stale-while-revalidate)

### Database
- **Serverless:** Neon auto-scales, no connection management
- **Indexes:** On `drill_key` for GROUP BY queries
- **Data volume:** Expected < 100K rows, well within limits

---

## Deployment Architecture

### Vercel Deployment
```
GitHub Push → Vercel Build → Deploy to Edge Network
                    │
                    ├── Install deps
                    ├── TypeScript compile
                    ├── Next.js build (static + serverless)
                    └── Environment variables injected
```

### Environment Variables (Vercel Dashboard)
| Variable | Scope | Description |
|----------|-------|-------------|
| `DATABASE_URL` | Production, Preview, Development | Neon connection string |

### Build Output
- Static pages: `/` (HTML + JS + CSS)
- Serverless functions: `/api/completions`, `/api/metrics`
- Assets: `/_next/static/*`, `/public/*`

---

## Monitoring & Observability

### Vercel Analytics
- Page views, performance metrics
- Core Web Vitals tracking

### Error Tracking (Future)
- Sentry or Vercel Logs for API errors
- Database query performance

### Database Monitoring
- Neon dashboard: Connections, query latency, storage
- Alert on connection failures

---

## Scalability Considerations

### Current Scale (MVP)
- Single-page application
- < 1000 daily submissions
- Neon free tier sufficient

### Growth Path
| Scale | Changes Needed |
|-------|----------------|
| 10K/day | Add Redis caching for metrics |
| 100K/day | Read replicas, query optimization |
| 1M/day | Partitioning, archive old data |

---

## Disaster Recovery

### Database
- **Neon:** Automatic backups, point-in-time recovery (7 days)
- **RPO:** < 1 hour (continuous backup)
- **RTO:** < 5 minutes (branch restore)

### Application
- **Vercel:** Immutable deployments, instant rollback
- **GitHub:** Source of truth, full history

---

## Development Workflow

### Local Development
```bash
# 1. Clone & install
git clone <repo>
cd grid-practice-log
npm install

# 2. Environment
cp .env.example .env.local
# Add DATABASE_URL

# 3. Database setup
# Run schema in Neon SQL editor or via migration

# 4. Dev server
npm run dev
# http://localhost:3000
```

### Code Quality Gates
```bash
# Pre-commit (husky)
npm run lint      # ESLint
npm run typecheck # TypeScript
npm run format    # Prettier

# CI (GitHub Actions)
- Lint
- Typecheck
- Build
- Test (future)
```

---

## Technology Decision Log

| Decision | Rationale | Alternatives Considered |
|----------|-----------|------------------------|
| Next.js App Router | Modern React, built-in API routes, excellent Vercel integration | Pages Router, Remix, Astro |
| Neon PostgreSQL | Serverless, auto-scaling, branching, generous free tier | Supabase, PlanetScale, Railway |
| CSS Modules + Global CSS | No runtime overhead, colocation, native CSS variables | Tailwind, Styled Components, Emotion |
| TypeScript | Type safety for API contracts, database rows | Plain JavaScript with JSDoc |
| Vercel | Native Next.js support, edge network, zero config | Netlify, AWS Amplify, Railway |
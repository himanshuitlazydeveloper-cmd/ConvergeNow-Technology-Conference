# Architecture Document: Grid Practice Log (D12-010)

## 1. System Overview

### 1.1 High-Level Architecture
```
┌─────────────────────────────────────────────────────────────────┐
│                        Client (Browser)                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │  Next.js    │  │  React      │  │  Client-Side State      │  │
│  │  App Router │──│  Components │──│  (Theme, Toast, Form)   │  │
│  └──────┬──────┘  └─────────────┘  └─────────────────────────┘  │
│         │                                                       │
│         ▼ HTTPS/JSON                                            │
└─────────┼───────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Vercel Edge Network                         │
│  ┌──────────────────┐  ┌────────────────────────────────────┐  │
│  │  Static Assets   │  │  API Routes (Serverless Functions) │  │
│  │  (CDN Cached)    │  │  /api/completions                  │  │
│  └──────────────────┘  └───────────────┬────────────────────┘  │
└────────────────────────────────────────┼────────────────────────┘
                                         │
                    ┌────────────────────┼────────────────────┐
                    ▼                    ▼                    ▼
           ┌───────────────┐    ┌───────────────┐    ┌───────────────┐
           │  Neon DB      │    │  Prisma ORM   │    │  Validation   │
           │  (PostgreSQL) │◄───│  (Type-safe)  │◄───│  (Zod)        │
           └───────────────┘    └───────────────┘    └───────────────┘
```

### 1.2 Key Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| **Next.js App Router** | Server Components by default, better performance, native API routes |
| **Serverless API Routes** | Scales automatically, no server management, pay-per-use |
| **Prisma ORM** | Type-safe database access, migration system, connection pooling |
| **Neon PostgreSQL** | Serverless, branching, auto-scaling, generous free tier |
| **Zod Validation** | Schema = Types, runtime validation, composable |
| **Client Context Providers** | Theme/Toast are cross-cutting, avoid prop drilling |

## 2. Component Architecture

### 2.1 Component Hierarchy
```
App (layout.tsx)
├── ThemeProvider (context)
├── ToastProvider (context)
├── Layout
│   ├── Header
│   │   ├── Logo
│   │   ├── Navigation (desktop)
│   │   ├── ThemeToggle
│   │   └── MobileMenuButton
│   ├── Main
│   │   ├── HomePage
│   │   │   ├── Hero
│   │   │   └── DrillsSection
│   │   │       ├── DrillCard × 3
│   │   │       │   ├── Card (UI)
│   │   │       │   ├── GridPreview (live CSS)
│   │   │       │   ├── CodeBlock (syntax highlighted)
│   │   │       │   └── Button (complete)
│   │   │       ├── CompletionForm (conditional)
│   │   │       └── Dashboard
│   │   │           ├── MetricCard × 3
│   │   │           ├── BarChart (completions)
│   │   │           ├── BarChart (average time)
│   │   │           ├── PieChart (distribution)
│   │   │           ├── TableDrillStats
│   │   │           └── RecentCompletionsTable
│   └── Footer
```

### 2.2 Component Categories

#### Presentational Components (UI)
- `Button`, `Input`, `Select`, `Card`, `CodeBlock`
- Pure functions of props, no side effects
- Highly reusable, heavily tested

#### Container Components (Logic)
- `DrillCard`, `CompletionForm`, `Dashboard`
- Manage local state, handle events
- Call API via fetch, show toasts

#### Provider Components (Context)
- `ThemeProvider`, `ToastProvider`
- Global state accessible anywhere
- Persist to localStorage

#### Layout Components
- `Layout`, `Header`, `Footer`
- Compose page structure
- Handle responsive navigation

### 2.3 Data Flow

```
User Action (Click, Input, Submit)
         │
         ▼
Event Handler (Component)
         │
         ├──► Local State Update (UI feedback)
         │
         ├──► API Call (fetch) ──► /api/completions
         │                              │
         │                              ▼
         │                     Zod Validation
         │                              │
         │                              ▼
         │                     Prisma Query
         │                              │
         │                              ▼
         │                     Neon PostgreSQL
         │                              │
         │                              ▼
         ◄──────────────────── Response ◄─┘
         │
         ▼
Toast Notification + State Update + Dashboard Refresh
```

## 3. API Layer

### 3.1 Route Structure
```
src/app/api/
└── completions/
    └── route.ts          # POST (create), GET (analytics)
```

### 3.2 API Endpoints

#### POST /api/completions
```typescript
// Request
{ drill_key: DrillKey, minutes_spent: number }

// Validation (Zod)
drill_key: enum ['two-columns', 'equal-cards', 'full-width-item']
minutes_spent: int, min 1, max 60

// Success Response (201)
{ success: true, message: "Drill completion saved.", data: Completion }

// Error Responses
400: { success: false, message: "Validation error details" }
500: { success: false, message: "Database error. Please try again." }
```

#### GET /api/completions
```typescript
// No parameters

// Success Response (200)
{
  totalRecords: number,
  completionsByDrill: Record<DrillKey, number>,
  averageTimeByDrill: Record<DrillKey, number>,
  recentCompletions: Completion[]
}

// Error Response
500: { success: false, message: "Failed to fetch analytics" }
```

### 3.3 Error Handling Strategy
- **Validation Errors**: 400 with field-specific messages
- **Database Errors**: 500 with generic message (no internal details)
- **Connection Failures**: Graceful degradation, user-facing toast
- **Logging**: Server-side console.error for debugging

## 4. Database Layer

### 4.1 Schema Design
```prisma
model GridCompletion {
  id           BigInt   @id @default(autoincrement())
  drillKey     String   @map("drill_key")
  minutesSpent Int      @map("minutes_spent")
  createdAt    DateTime @default(now()) @map("created_at")

  @@index([drillKey])
  @@index([createdAt])
  @@map("grid_completions")
}
```

### 4.2 Constraints
```sql
-- Enforced at database level
CONSTRAINT valid_drill_key CHECK (
  drill_key IN ('two-columns', 'equal-cards', 'full-width-item')
)
CONSTRAINT valid_minutes CHECK (minutes_spent BETWEEN 1 AND 60)
```

### 4.3 Indexes
- `drillKey`: Optimizes drill-wise aggregations
- `createdAt`: Optimizes recent completions query

### 4.4 Prisma Client Configuration
```typescript
// Singleton pattern for serverless
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }
export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error']
})
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

### 4.5 Query Patterns
```typescript
// Create (POST)
prisma.gridCompletion.create({
  data: { drillKey, minutesSpent }
})

// Count (GET Analytics)
prisma.gridCompletion.count()

// Group By Drill (GET Analytics)
prisma.gridCompletion.groupBy({
  by: ['drillKey'],
  _count: { drillKey: true },
  _avg: { minutesSpent: true }
})

// Recent (GET Analytics)
prisma.gridCompletion.findMany({
  take: 10,
  orderBy: { createdAt: 'desc' }
})
```

## 5. State Management

### 5.1 Theme State (Context)
```typescript
// ThemeProvider
State: 'light' | 'dark'
Persistence: localStorage.theme
Initialization: localStorage > system preference > light
API: toggleTheme(), setTheme()
```

### 5.2 Toast State (Context)
```typescript
// ToastProvider
State: Toast[] (id, type, message)
API: addToast(type, message), removeToast(id)
Auto-dismiss: 5 seconds
Rendering: Fixed portal at top-right
```

### 5.3 Form State (Local)
```typescript
// CompletionForm
drillKey: DrillKey | ''
minutesSpent: string
errors: { drillKey?, minutesSpent? }
loading: boolean
```

### 5.4 Drill Completion State (Local)
```typescript
// DrillsSection
completedDrills: Set<DrillKey>
showForm: boolean
selectedDrill: DrillKey | ''
```

### 5.5 Dashboard State (Local)
```typescript
// Dashboard
analytics: Analytics | null
loading: boolean
refreshing: boolean
```

## 6. Client-Side Routing

### 6.1 Single Page Application
- All content on `/` (HomePage)
- Section navigation via anchor links:
  - `#drills` - Drill cards
  - `#form` - Completion form
  - `#dashboard` - Analytics dashboard
- Smooth scroll behavior via CSS

### 6.2 No Client-Side Router Needed
- No dynamic routes
- No authentication
- No multi-page navigation
- `next/link` used only for footer external links

## 7. Security Architecture

### 7.1 Defense in Depth
```
┌─────────────────────────────────────┐
│         Client-Side Validation       │
│  (Zod schema, immediate feedback)   │
└──────────────────┬──────────────────┘
                   │ HTTPS
                   ▼
┌─────────────────────────────────────┐
│         Server-Side Validation       │
│  (Same Zod schema, authoritative)   │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│      Parameterized Queries (Prisma)  │
│      (SQL Injection Prevention)      │
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│      Database CHECK Constraints      │
│      (Data Integrity Guarantee)      │
└─────────────────────────────────────┘
```

### 7.2 Secrets Management
- `DATABASE_URL` only in server environment variables
- Never exposed to client bundle
- Vercel environment variables for production
- `.env.example` for documentation

### 7.3 Content Security Policy
```javascript
// next.config.js headers (production)
Content-Security-Policy: 
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  font-src 'self' data:;
  connect-src 'self' https://*.neon.tech;
```

## 8. Performance Architecture

### 8.1 Rendering Strategy
| Route | Strategy | Reason |
|-------|----------|--------|
| `/` | Dynamic (force-dynamic) | Uses ThemeProvider context |
| `/api/completions` | Serverless Function | Database operations |

### 8.2 Optimization Techniques
- **Font Optimization**: `next/font` with preload, display: swap
- **Code Splitting**: Automatic per route/component
- **Tree Shaking**: ES modules, unused code eliminated
- **CSS Purging**: Tailwind removes unused utilities
- **Image Optimization**: N/A (no images, CSS-only previews)
- **Caching**: Static assets cached via Vercel CDN

### 8.3 Bundle Analysis
```bash
# Analyze bundle size
npx @next/bundle-analyzer
```

## 9. Deployment Architecture

### 9.1 Vercel Deployment
```
GitHub Push
     │
     ▼
Vercel Build
     │
     ├── npm install
     ├── prisma generate
     ├── next build (type-check, lint)
     └── Static asset optimization
     │
     ▼
Deploy to Edge Network
     │
     ├── Static files → CDN
     ├── API routes → Serverless Functions
     └── Environment variables injected
     │
     ▼
Health Checks → Production Traffic
```

### 9.2 Database Migration
```bash
# Automatic on deploy (via postinstall)
prisma generate

# Manual migration (if schema changes)
prisma migrate deploy
```

### 9.3 Environment Configuration
| Environment | DATABASE_URL | Purpose |
|-------------|--------------|---------|
| Development | Local .env | Local development |
| Preview | Vercel Preview Env | PR deployments |
| Production | Vercel Prod Env | Live site |

## 10. Monitoring & Observability

### 10.1 Logging
- **Development**: Prisma query logs, API errors
- **Production**: Vercel function logs, error tracking

### 10.2 Error Boundaries
- Component-level error boundaries for graceful degradation
- API route try/catch with user-friendly messages

### 10.3 Health Checks
- API endpoint responds 200/500 appropriately
- Database connection verified on each request

## 11. Scalability Considerations

### 11.1 Current Limits
- Neon Free Tier: 0.5 GB storage, 100 hrs compute/month
- Vercel Hobby: 100 GB bandwidth, 12 serverless function invocations/sec

### 11.2 Growth Path
| Bottleneck | Solution |
|------------|----------|
| Database size | Neon Pro (10 GB+), archiving old records |
| API latency | Connection pooling, read replicas |
| Function duration | Optimize queries, add caching |
| Traffic spikes | Vercel Pro (autoscaling), edge caching |

## 12. Disaster Recovery

### 12.1 Backup Strategy
- Neon: Automatic daily backups, point-in-time recovery
- Git: Full source code history
- Schema: Prisma migrations in version control

### 12.2 Rollback Procedure
1. Revert Git commit
2. Vercel auto-deploys previous version
3. If migration issue: `prisma migrate resolve --rolled-back`

## 13. Technology Version Matrix

| Layer | Technology | Version | Update Policy |
|-------|------------|---------|---------------|
| Runtime | Node.js | 18.x LTS | Major annually |
| Framework | Next.js | 14.2.x | Patch monthly, minor quarterly |
| Language | TypeScript | 5.6.x | Minor quarterly |
| Database | PostgreSQL | 16 (Neon) | Managed by Neon |
| ORM | Prisma | 5.22.x | Patch monthly |
| Styling | Tailwind | 3.4.x | Minor quarterly |
| Testing | Vitest/Playwright | Latest | Patch monthly |

## 14. Architecture Decision Records (ADRs)

### ADR-001: Next.js App Router over Pages Router
**Status**: Accepted
**Context**: New project, long-term maintainability
**Decision**: Use App Router with Server Components
**Consequences**: Learning curve, but better performance and DX

### ADR-002: Prisma over Raw SQL
**Status**: Accepted
**Context**: Type safety, migration management, developer productivity
**Decision**: Use Prisma ORM
**Consequences**: Slight overhead, but eliminates SQL injection risk

### ADR-003: Neon over Self-Hosted PostgreSQL
**Status**: Accepted
**Context**: Serverless architecture, free tier, zero ops
**Decision**: Use Neon serverless PostgreSQL
**Consequences**: Vendor lock-in, but excellent DX and scaling

### ADR-004: Zod for Validation
**Status**: Accepted
**Context**: Shared validation logic client/server
**Decision**: Use Zod schemas as single source of truth
**Consequences**: Bundle size increase (~10KB), but DRY validation

### ADR-005: Context over Redux/Zustand
**Status**: Accepted
**Context**: Simple global state (theme, toasts)
**Decision**: React Context + useState
**Consequences**: Simpler, no extra dependency, sufficient for needs
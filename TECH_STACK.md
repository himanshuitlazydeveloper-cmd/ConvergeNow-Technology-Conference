# Technology Stack: Grid Practice Log (D12-010)

## Core Technologies

### Frontend Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 14.2.15 | React framework with App Router, Server Components, API Routes |
| **React** | 18.3.1 | UI library for component-based architecture |
| **TypeScript** | 5.6.3 | Static type checking for improved developer experience |

### Styling
| Technology | Version | Purpose |
|------------|---------|---------|
| **Tailwind CSS** | 3.4.14 | Utility-first CSS framework for rapid styling |
| **PostCSS** | 8.4.47 | CSS processing with Autoprefixer |
| **Autoprefixer** | 10.4.20 | Automatic vendor prefixing |

### Database & ORM
| Technology | Version | Purpose |
|------------|---------|---------|
| **Neon PostgreSQL** | - | Serverless PostgreSQL database |
| **Prisma ORM** | 5.22.0 | Type-safe database client with migrations |

### UI Components & Libraries
| Technology | Version | Purpose |
|------------|---------|---------|
| **Lucide React** | 0.454.0 | Clean, consistent icon library |
| **Recharts** | 2.12.7 | Composable charting library for analytics |
| **React Syntax Highlighter** | 15.6.1 | Code syntax highlighting for worked examples |
| **clsx** | 2.1.1 | Conditional className utility |
| **tailwind-merge** | 2.5.4 | Merge Tailwind classes without conflicts |

### Validation
| Technology | Version | Purpose |
|------------|---------|---------|
| **Zod** | 3.23.8 | Schema validation for API inputs |

### Development Tools
| Technology | Version | Purpose |
|------------|---------|---------|
| **ESLint** | 8.57.1 | Code linting with Next.js config |
| **Prettier** | (built-in) | Code formatting |

### Testing
| Technology | Version | Purpose |
|------------|---------|---------|
| **Vitest** | 2.1.4 | Fast unit/integration testing |
| **@testing-library/react** | 16.0.1 | Component testing utilities |
| **@testing-library/jest-dom** | 6.6.3 | Custom Jest matchers |
| **Playwright** | 1.48.2 | End-to-end browser testing |
| **jsdom** | 25.0.1 | DOM simulation for unit tests |

### Deployment & Infrastructure
| Technology | Purpose |
|------------|---------|
| **Vercel** | Hosting, CI/CD, edge functions |
| **GitHub** | Source control, CI triggers |
| **Neon** | Managed PostgreSQL database |

## Architecture Decisions

### 1. Next.js App Router
**Decision**: Use App Router with Server Components by default
**Rationale**: 
- Better performance with React Server Components
- Built-in API routes for backend logic
- Improved SEO and initial load performance
- Native streaming and Suspense support

### 2. TypeScript Strict Mode
**Decision**: Enable strict mode in tsconfig.json
**Rationale**:
- Catch bugs at compile time
- Better IDE support and refactoring
- Enforce type safety across the codebase

### 3. Tailwind CSS with CSS Variables
**Decision**: Use Tailwind for styling with custom color palette
**Rationale**:
- Rapid UI development with utility classes
- Built-in dark mode support via `dark:` variant
- Consistent design system via theme configuration
- Small production bundle (purged unused styles)

### 4. Prisma ORM with Neon
**Decision**: Use Prisma for database access
**Rationale**:
- Type-safe database queries with auto-generated types
- Migration system for schema evolution
- Connection pooling optimized for serverless
- Excellent TypeScript integration

### 5. Zod for Validation
**Decision**: Use Zod schemas for API validation
**Rationale**:
- Schema definition = TypeScript types (DRY)
- Runtime validation with detailed error messages
- Composable and reusable validation logic
- Works on both client and server

### 6. Client-Side State Management
**Decision**: React Context + useState for theme/toast
**Rationale**:
- Simple state needs don't require external library
- Theme and toast are cross-cutting concerns
- No prop drilling with Context providers

### 7. Testing Strategy
**Decision**: Vitest for unit, Playwright for E2E
**Rationale**:
- Vitest: Fast, Vite-native, Jest-compatible API
- Playwright: Reliable cross-browser E2E testing
- Both support TypeScript natively

## Project Configuration Files

### package.json Key Scripts
```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "type-check": "tsc --noEmit",
  "test": "vitest run",
  "test:e2e": "playwright test",
  "db:generate": "prisma generate",
  "db:push": "prisma db push",
  "db:migrate": "prisma migrate deploy"
}
```

### TypeScript Configuration
- Target: ES2017
- Module: ESNext (bundler resolution)
- Strict: true
- JSX: preserve (Next.js handles)
- Path aliases: `@/*` → `./src/*`

### Tailwind Configuration
- Dark mode: `class` strategy
- Custom colors: primary, secondary, background, card, text, success, error
- Custom fonts: Inter (sans), JetBrains Mono (mono)
- Custom animations: fade-in, slide-up, slide-down, pulse-soft

### Prisma Schema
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

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string |

## Dependency Graph

```
next
├── react
├── react-dom
├── @prisma/client
│   └── prisma (dev)
├── lucide-react
├── recharts
├── react-syntax-highlighter
├── zod
├── clsx
└── tailwind-merge

devDependencies:
├── typescript
├── tailwindcss
├── postcss
├── autoprefixer
├── eslint
├── vitest
├── @vitejs/plugin-react
├── @testing-library/react
├── @testing-library/jest-dom
├── playwright
├── jsdom
└── prisma
```

## Version Pinning Strategy

All dependencies pinned to exact versions (no `^` or `~`) for reproducible builds. Updates performed intentionally via `npm update` with testing.

## Security Considerations

1. **Database**: Connection string only in server environment variables
2. **Validation**: Zod schemas on all API inputs (client + server)
3. **SQL Injection**: Prisma parameterized queries
4. **XSS**: React's built-in escaping, no dangerouslySetInnerHTML for user content
5. **CSP**: Configured via Next.js headers in production

## Performance Optimizations

1. **Code Splitting**: Automatic via Next.js App Router
2. **Font Optimization**: `next/font` for Inter and JetBrains Mono
3. **Image Optimization**: Not needed (no images, pure CSS previews)
4. **Bundle Analysis**: Available via `@next/bundle-analyzer`
5. **Caching**: Static generation where possible, dynamic for personalized content
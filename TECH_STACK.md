# TECHNOLOGY STACK
## Grid Practice Log - Project D12-010

---

## Frontend Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 14.x (App Router) | React framework with SSR, API routes, optimized builds |
| **React** | 18.x | Component-based UI library |
| **TypeScript** | 5.x | Type-safe JavaScript |

---

## Styling
| Technology | Purpose |
|------------|---------|
| **CSS Modules / Global CSS** | Component-scoped and global styles |
| **CSS Grid / Flexbox** | Layout system (core to the project) |
| **Custom Properties (CSS Variables)** | Design tokens, theming |
| **Modern CSS** | Animations, transitions, clamp(), container queries |

### Design Tokens
```css
:root {
  /* Colors */
  --color-bg: #0a0f1a;
  --color-bg-elevated: #111827;
  --color-surface: #1e293b;
  --color-border: #334155;
  --color-primary: #8b5cf6;
  --color-primary-hover: #7c3aed;
  --color-secondary: #22d3ee;
  --color-accent: #3b82f6;
  --color-success: #22c55e;
  --color-error: #ef4444;
  --color-text: #f1f5f9;
  --color-text-muted: #94a3b8;
  --color-text-subtle: #64748b;
  
  /* Spacing (8px base) */
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.25rem;  /* 20px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
  --space-10: 2.5rem;  /* 40px */
  --space-12: 3rem;    /* 48px */
  --space-16: 4rem;    /* 64px */
  
  /* Typography */
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
  --text-5xl: 3rem;
  
  /* Border Radius */
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-2xl: 1.5rem;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 200ms ease;
  --transition-slow: 300ms ease;
  
  /* Z-index */
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-modal: 300;
  --z-toast: 400;
}
```

---

## Backend & Database
| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js API Routes** | 14.x | Serverless backend functions |
| **Neon PostgreSQL** | Serverless | Managed PostgreSQL database |
| **@neondatabase/serverless** | Latest | Official Neon driver for serverless |
| **ws** | Latest | WebSocket polyfill for Neon |

### Database Connection
```typescript
// lib/db.ts
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);
export { sql };
```

---

## Development Tools
| Tool | Purpose |
|------|---------|
| **ESLint** | Code linting |
| **Prettier** | Code formatting |
| **TypeScript** | Static type checking |
| **PostCSS** | CSS processing |
| **Autoprefixer** | Vendor prefixes |

---

## Deployment
| Platform | Purpose |
|----------|---------|
| **Vercel** | Hosting, CI/CD, edge functions |
| **GitHub** | Source control, Actions (optional) |
| **Neon** | Managed PostgreSQL |

---

## Environment Variables
```bash
# .env.local (never committed)
DATABASE_URL=postgresql://user:pass@ep-xxx.us-east-1.aws.neon.tech/dbname?sslmode=require

# .env.example (committed)
DATABASE_URL=
```

---

## Project Structure
```
/workspace/app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── completions/
│   │   │   │   └── route.ts      # POST /api/completions
│   │   │   └── metrics/
│   │   │       └── route.ts      # GET /api/metrics
│   │   ├── globals.css           # Global styles & design tokens
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Landing page
│   ├── components/
│   │   ├── ExerciseCard.tsx      # Exercise display card
│   │   ├── GridPreview.tsx       # Live CSS Grid demo
│   │   ├── CompletionForm.tsx    # Form component
│   │   ├── MetricsDashboard.tsx  # Progress metrics
│   │   ├── Hero.tsx              # Introduction section
│   │   └── Navigation.tsx        # Nav component
│   ├── lib/
│   │   ├── db.ts                 # Neon connection
│   │   ├── validation.ts         # Server-side validation
│   │   └── utils.ts              # Helper functions
│   └── types/
│       └── index.ts              # TypeScript types
├── public/
│   └── favicon.ico
├── .env.example
├── .gitignore
├── next.config.js
├── package.json
├── tsconfig.json
├── postcss.config.js
└── README.md
```

---

## Key Dependencies (package.json)
```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "@neondatabase/serverless": "^0.9.0",
    "ws": "^8.16.0"
  },
  "devDependencies": {
    "@types/node": "^20.12.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@types/ws": "^8.5.10",
    "typescript": "^5.4.0",
    "eslint": "^8.57.0",
    "eslint-config-next": "^14.2.0",
    "prettier": "^3.2.0"
  }
}
```

---

## Browser Compatibility
- Chrome 100+
- Firefox 100+
- Safari 15+
- Edge 100+

---

## Performance Targets
- Lighthouse Performance: > 90
- Lighthouse Accessibility: > 95
- Lighthouse Best Practices: > 90
- Lighthouse SEO: > 90
- Core Web Vitals: All "Good"
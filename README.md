# Grid Practice Log

A professional, interactive CSS Grid learning website with three practical exercises, a completion tracking form, and real-time progress metrics powered by Neon PostgreSQL.

**Project ID:** D12-010  
**Developer:** Himanshu Shahare  
**Tester:** Piyanshu  
**Deployer:** Ayush Meshram

---

## 🎯 Features

- **Three CSS Grid Exercises** with live visual demonstrations:
  - Two Columns — `grid-template-columns: repeat(2, 1fr)`
  - Equal Cards — `grid-template-columns: repeat(3, 1fr)`
  - Full Width Item — `grid-column: 1 / -1`
- **Completion Form** with client & server-side validation
- **Neon PostgreSQL** persistence for drill completions
- **Real-time Metrics Dashboard** — total records, completions by drill, average time
- **Responsive Design** — mobile-first, works on all devices
- **Accessible** — WCAG 2.1 AA compliant
- **Modern Stack** — Next.js 14, React 18, TypeScript

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17+
- npm 9+
- Neon PostgreSQL account (free tier works)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd grid-practice-log

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your DATABASE_URL

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗄️ Database Setup

### 1. Create Neon Project
1. Go to [console.neon.tech](https://console.neon.tech)
2. Create a new project (free tier)
3. Copy the connection string

### 2. Run Schema
In the Neon SQL Editor, execute:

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

### 3. Configure Environment
```bash
# .env.local
DATABASE_URL=postgresql://user:pass@ep-xxx.us-east-1.aws.neon.tech/dbname?sslmode=require
```

---

## 🛠️ Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Run production server locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript compiler check |
| `npm run format` | Format with Prettier |

### Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── completions/route.ts  # POST /api/completions
│   │   └── metrics/route.ts      # GET /api/metrics
│   ├── globals.css               # Design system & global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/
│   ├── Hero.tsx                  # Introduction section
│   ├── ExerciseCard.tsx          # Exercise display card
│   ├── GridPreview.tsx           # Live CSS Grid demo
│   ├── CompletionForm.tsx        # Form with validation
│   ├── MetricsDashboard.tsx      # Progress metrics
│   └── Toast.tsx                 # Notification component
├── lib/
│   ├── db.ts                     # Neon connection
│   └── validation.ts             # Server-side validators
└── types/
    └── index.ts                  # TypeScript interfaces
```

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in [Vercel Dashboard](https://vercel.com/dashboard)
3. Add environment variable:
   - `DATABASE_URL` = your Neon connection string
4. Deploy

### Manual Build

```bash
npm run build
npm run start
```

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string |

---

## 📡 API Reference

### POST `/api/completions`

Submit a drill completion.

**Request:**
```json
{
  "drill_key": "two-columns",
  "minutes_spent": 12
}
```

**Success (201):**
```json
{
  "success": true,
  "message": "Drill completion saved."
}
```

**Error (400):**
```json
{
  "success": false,
  "error": "Validation error message"
}
```

### GET `/api/metrics`

Retrieve progress metrics.

**Response (200):**
```json
{
  "totalRecords": 42,
  "completionsByDrill": [
    {"drill_key": "two-columns", "count": 15},
    {"drill_key": "equal-cards", "count": 18},
    {"drill_key": "full-width-item", "count": 9}
  ],
  "averageTimeByDrill": [
    {"drill_key": "two-columns", "avg_minutes": 12.5},
    {"drill_key": "equal-cards", "avg_minutes": 18.3},
    {"drill_key": "full-width-item", "avg_minutes": 8.7}
  ]
}
```

---

## ✅ Validation Rules

### Server-Side (Enforced)
- `drill_key` must be: `two-columns`, `equal-cards`, or `full-width-item`
- `minutes_spent` must be an integer between 1 and 60
- Both fields required
- Parameterized queries prevent SQL injection

### Client-Side (UX)
- Real-time inline validation
- Disabled submit during request
- Toast notifications for success/error
- Form reset on success

---

## 🎨 Design System

The project uses a custom CSS design system with:

- **CSS Custom Properties** for colors, spacing, typography
- **Dark theme** with violet/cyan brand colors
- **8px spacing scale**
- **Fluid typography** with `clamp()`
- **Smooth animations** (respects `prefers-reduced-motion`)
- **Responsive breakpoints**: 640px, 1024px, 1280px

---

## ♿ Accessibility

- Semantic HTML5 structure
- Heading hierarchy (h1 → h2 → h3)
- Focus visible states
- Keyboard navigation
- ARIA labels & live regions
- Color contrast ≥ 4.5:1
- Reduced motion support
- Form labels & error announcements

---

## 🧪 Testing

```bash
# Type checking
npm run typecheck

# Linting
npm run lint

# Production build test
npm run build && npm run start
```

### Manual Test Checklist
- [ ] Hero section loads with animation
- [ ] Three exercise cards display with live grids
- [ ] "Mark Complete" scrolls to form with correct drill
- [ ] Form validates client & server side
- [ ] Valid submission saves to database
- [ ] Success message displays exactly: "Drill completion saved."
- [ ] Metrics update in real-time
- [ ] Responsive on mobile/tablet/desktop
- [ ] No console errors

---

## 📁 Documentation

| File | Description |
|------|-------------|
| `PROJECT_BRIEF.md` | Project overview & requirements |
| `PRD.md` | Product Requirements Document |
| `TECH_STACK.md` | Technology choices & versions |
| `DESIGN.md` | Visual design specification |
| `ARCHITECTURE.md` | System architecture & data flow |
| `IMPLEMENTATION_PLAN.md` | Phase-by-phase build plan |
| `TESTING_PLAN.md` | Comprehensive test cases |
| `AGENTS.md` | Agent roles & responsibilities |

---

## 🔒 Security

- Database credentials only in server environment
- Parameterized SQL queries (no injection risk)
- Server-side validation on all inputs
- HTTPS enforced by Vercel
- No sensitive data in frontend bundle

---

## 📄 License

This project is for educational purposes as part of Project D12-010.

---

## 🤝 Contributing

This is a course project. For issues or suggestions, contact the project team.

**Team:**
- Developer: Himanshu Shahare
- Tester: Piyanshu
- Deployer: Ayush Meshram
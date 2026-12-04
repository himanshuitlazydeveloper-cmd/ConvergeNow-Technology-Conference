# Grid Practice Log

**Project D12-010** - Master CSS Grid Through Practice

An interactive educational platform for learning CSS Grid layouts through hands-on exercises, worked examples, and progress tracking with a Neon PostgreSQL backend.

## Features

- **Three Interactive CSS Grid Drills**: Two Columns, Equal Cards, Full Width Item
- **Worked Examples**: Complete, explained CSS code for each grid pattern
- **Live Previews**: Real-time visual demonstrations of each grid layout
- **Progress Tracking**: Log completion time and save to Neon PostgreSQL database
- **Analytics Dashboard**: View completion statistics, drill-wise counts, and average times
- **Dark/Light Mode**: Full theme support with system preference detection
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Real-time Notifications**: Toast notifications for success/error states

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Neon PostgreSQL
- **ORM**: Prisma
- **Icons**: Lucide React
- **Charts**: Recharts
- **Syntax Highlighting**: React Syntax Highlighter
- **Testing**: Vitest (unit), Playwright (E2E)
- **Deployment**: Vercel

## Project Structure

```
src/
├── app/
│   ├── api/completions/route.ts    # API endpoints for completions
│   ├── globals.css                  # Global styles
│   ├── layout.tsx                   # Root layout
│   └── page.tsx                     # Home page
├── components/
│   ├── dashboard/Dashboard.tsx      # Analytics dashboard
│   ├── drills/DrillCard.tsx         # Individual drill cards
│   ├── forms/CompletionForm.tsx     # Progress logging form
│   ├── layout/                      # Header, Footer, Layout
│   ├── sections/                    # Hero, DrillsSection
│   └── ui/                          # Reusable UI components
├── hooks/
│   ├── useTheme.tsx                 # Dark/light mode
│   └── useToast.tsx                 # Toast notifications
├── lib/
│   ├── drills.ts                    # Drill definitions
│   ├── prisma.ts                    # Prisma client
│   ├── utils.ts                     # Utility functions
│   └── validations.ts               # Zod validation schemas
├── types/index.ts                   # TypeScript types
└── test/setup.ts                    # Test configuration
```

## Getting Started

### Prerequisites

- Node.js 18+
- Neon PostgreSQL database (free tier available at [neon.tech](https://neon.tech))

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd grid-practice-log

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your Neon DATABASE_URL

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

```sql
CREATE TABLE grid_completions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    drill_key TEXT NOT NULL,
    minutes_spent INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT valid_drill_key CHECK (
        drill_key IN ('two-columns', 'equal-cards', 'full-width-item')
    ),
    CONSTRAINT valid_minutes CHECK (minutes_spent BETWEEN 1 AND 60)
);
```

## API Endpoints

### POST /api/completions
Save a completed drill.

**Request:**
```json
{
  "drill_key": "two-columns",
  "minutes_spent": 12
}
```

**Response:**
```json
{
  "success": true,
  "message": "Drill completion saved.",
  "data": {
    "id": 1,
    "drill_key": "two-columns",
    "minutes_spent": 12,
    "created_at": "2024-01-15T10:00:00.000Z"
  }
}
```

### GET /api/completions
Retrieve analytics data.

**Response:**
```json
{
  "totalRecords": 5,
  "completionsByDrill": {
    "two-columns": 2,
    "equal-cards": 2,
    "full-width-item": 1
  },
  "averageTimeByDrill": {
    "two-columns": 15,
    "equal-cards": 20,
    "full-width-item": 25
  },
  "recentCompletions": [...]
}
```

## Testing

```bash
# Run unit tests
npm run test

# Run E2E tests (requires dev server running)
npm run test:e2e

# Run type checking
npm run type-check

# Run linting
npm run lint
```

## Deployment

### Vercel Deployment

1. Push to GitHub
2. Import project in Vercel
3. Add `DATABASE_URL` environment variable
4. Deploy

The `postinstall` script runs `prisma generate` automatically.

## Project Information

- **Project ID**: D12-010
- **Developer**: Himanshu Shahare
- **Tester**: Piyanshu
- **Deployer**: Ayush Meshram
- **Category**: Educational CSS Practice Platform

## License

MIT License - see LICENSE file for details.
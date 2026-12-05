# Source Note – Dataset Publisher Citation Platform

Developer: HIMANSHU SHAHARE | Project ID: D13-010

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and set `DATABASE_URL` (Neon PostgreSQL connection string).
3. Run `npm start` (port 3000).

## Database
Table `source_note` is auto-created on startup:
```sql
CREATE TABLE IF NOT EXISTS source_note (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    dataset_key TEXT NOT NULL,
    publisher_url TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

## Deploy (Vercel)
- Set `DATABASE_URL` in Vercel env vars.
- Deploy; `vercel.json` routes API to app.js and static to /public.

## API
- POST /api/source-notes
- GET /api/source-notes
- GET /api/metrics
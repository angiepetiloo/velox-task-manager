# System Rules - Velox Task Manager

## Security Rules
- **R01**: Every Supabase table must have RLS enabled. No table may be read or written without a valid auth.uid() check.
- **R02**: The `SUPABASE_SERVICE_ROLE_KEY` is only used in server-side code. It must never appear in any client bundle.
- **R03**: All user inputs are validated with Zod before being passed to a server action or database query.
- **R04**: Middleware refreshes session tokens on every request to prevent stale auth states.

## Code Quality Rules
- **R05**: TypeScript strict mode is on. Zero use of `any`. All data shapes are typed via interfaces in `/src/lib/types.ts`.
- **R06**: One component per file. File name matches the exported component name in kebab-case (e.g., `priority-badge.tsx`).
- **R07**: Server Components are the default. `"use client"` is added only when browser APIs, hooks, or event handlers are needed.
- **R08**: No business logic inside React components. Logic lives in server actions (`/src/app/actions/`) or utility functions (`/src/lib/`).

## Database Rules
- **R09**: All schema changes are tracked as sequential SQL migration files in `/supabase/migrations/`.
- **R10**: Foreign keys use `ON DELETE CASCADE` to ensure deleting a parent (e.g., board) removes children (e.g., columns, tasks).
- **R11**: Every table includes `created_at` and `updated_at` `timestamptz` columns. `updated_at` is managed by a database trigger.
- **R12**: Schema must satisfy 3NF: no transitive dependencies, no repeating groups, every non-key attribute depends on the whole key.

## Performance Rules
- **R13**: Data fetching for initial views happens in Server Components to keep the client bundle lean.
- **R14**: Every async page segment has a co-located `loading.tsx` with matching skeleton UI to prevent layout shift.
- **R15**: Images use Next.js `<Image>` with explicit width/height. No raw `<img>` tags.
- **R16**: Database queries select only the columns needed — no `SELECT *` in production queries.

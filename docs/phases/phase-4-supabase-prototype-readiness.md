# Phase 4 — Prototype Backend & Supabase Readiness

**Status:** `DONE`

## 1. Objective

Keep local UI feeding frictionless (`.nakshatra/db.json`) while preparing every backend contract so deploying the prototype to **Vercel + Supabase** requires **zero code changes and zero login UI**.

## 2. Sub-Phases Completed

- **Phase 4A (SQL Migrations & Seed):** Added `supabase/migrations/005_prototype_backend_ready.sql` (`public.projects`, RLS, `fk_pages_project`, dynamic slug checks replacing hardcoded category/theme enums) and `supabase/seed_prototype_user.sql`.
- **Phase 4B (Prototype No-Login Supabase Mode):** Added `getPrototypeOwnerId()` in `src/lib/env/runtime-mode.ts`, `createSupabaseDataClient()` in `src/lib/db/supabase/client.ts`, and prototype user resolution in `src/lib/auth/supabase-auth.ts`.
- **Phase 4C (Repos & MCP Admin Reads):** Added `{ admin?: boolean }` repository option in `src/lib/db/index.ts` and wired `/api/mcp` handlers (`tools-pages.ts`, `tools-handoff.ts`) to use owner-scoped service-role reads so Bearer-token MCP calls never return empty under cookie-based RLS.
- **Phase 4D (Dynamic Category Validation):** Replaced hardcoded 16-item enum in `src/lib/validation/page-schema.ts` with lowercase kebab-case slug validation.
- **Phase 4E (Verification):** Added `npm run verify:4` (`scripts/verify-phase-4.ts`) and ran full verification gate.

## 3. 3-Minute Vercel + Supabase Plug-In Checklist (When Ready to Deploy)

1. **Run SQL in Supabase SQL Editor** in order:
   - `supabase/migrations/001_tables.sql`
   - `supabase/migrations/002_rls.sql`
   - `supabase/migrations/003_rpc_save_page.sql`
   - `supabase/migrations/004_rpc_duplicate_page.sql`
   - `supabase/migrations/005_prototype_backend_ready.sql`
   - `supabase/seed_prototype_user.sql`
2. **Set 4 Environment Variables in Vercel (or `.env.local`):**
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `PROTOTYPE_OWNER_ID=00000000-0000-4000-8000-000000000001`
3. **Deploy:** Push to Vercel — Projects, Pages, Studio, and `/api/mcp` automatically switch from Local JSON to Supabase with zero login screen.

# Phase 0.2 — Data, Storage & Auth Contract

**Status:** `LOCKED` _(Approved by Product Owner)_

## 1. Objective

Lock a single persistence, storage, and Email/Password authentication contract with 100% parity between **Supabase (Postgres + Storage + Auth)** and **Local JSON/FS fallback** — zero `if (supabase)` leaks in UI or API routes.

## 2. Locked Decisions (All 5 Gaps Resolved)

1. **Normalized Schema (`pages` + `page_sections`):**
   - `pages` owns metadata, `owner_id`, nullable `project_id` (Phase 2 ready), `theme_preset_id`, `viewport_width`, `composition_hash`, `version`, and full-page reference pointers.
   - `page_sections` references `pages(id) ON DELETE CASCADE` with `UNIQUE (page_id, position) DEFERRABLE INITIALLY DEFERRED` for safe transactional reordering.
   - `PageRepository` always returns the unified `Page` model (`sections: PageSectionInstance[]`).
2. **Hardened Optimistic Locking (`F9`):**
   - Atomic `save_page_with_sections` RPC acquires `SELECT ... FOR UPDATE` on `pages`, enforces `version = p_expected_version` (raising `40001` / `VERSION_CONFLICT` on mismatch), increments `version`, and syncs `page_sections` in one transaction.
   - Clients queue saves single-flight (debounced in-tab) and surface a `409` Reload/Overwrite banner on true multi-tab conflicts using the returned `serverPage`.
3. **Bulletproof Reference Cleanup:**
   - Deterministic overwrite paths: `{ownerId}/{pageId}/full.webp` and `{ownerId}/{pageId}/sections/{instanceId}.webp` (aligned to WebP @ 1x DPR in Phase 0.3) + `{ownerId}/{pageId}/assets/{assetId}.{ext}` for direct uploads, with `upsert: true` + `?v={referenceHash}` cache-busting (zero orphans on re-capture).
   - Immediate best-effort delete on page/section removal; failed storage deletes are recorded in `storage_cleanup_queue` (or `.nakshatra/db.json`) and drained on subsequent cleanup calls.
4. **Auth & `/api/mcp` Boundary:**
   - Supabase Email/Password Auth for browser sessions + RLS (`auth.uid() = owner_id`).
   - `mcp_api_tokens` stores **SHA-256 `token_hash`** only (`nk_live_...` shown once on creation), `token_prefix`, `owner_id`, `revoked_at`, `last_used_at`. `/api/mcp` resolves `owner_id` from the Bearer token hash and scopes all 6 read-only tools strictly to that owner.
5. **Crash-Proof Local Dev Fallback Parity:**
   - Auto-activates when Supabase env vars are absent; stores data in gitignored `.nakshatra/db.json` and PNGs in `.nakshatra/references/{ownerId}/{pageId}/...`.
   - Uses an in-process async mutex, `.tmp` atomic write + `fs.rename` (3x retry on Windows `EPERM`/`EBUSY`), `.bak` last-good backup auto-recovery, and Zod read/write validation.
   - Local auth returns `local-dev-user` without login blocking and supports both `LOCAL_MCP_TOKEN` (`nk_local_dev`) and locally created/revoked tokens.

## 3. Deliverables (Locked)

- SQL Migrations: `supabase/migrations/001_tables.sql`, `002_rls.sql`, `003_rpc_save_page.sql`, `004_rpc_duplicate_page.sql`.
- TypeScript Contracts: `src/types/{page,visual-reference,auth,repository,storage}.ts`.
- Boundary Validation & Paths: `src/lib/validation/{page-schema,auth-schema}.ts`, `src/lib/storage/reference-paths.ts`.
- Automated Contract Verification: `npm run verify:0.2`.

## 4. Exit Gate (Completed)

- [x] All 5 gaps discussed, hardened, and resolved with Product Owner.
- [x] Schema, RLS, RPCs, Auth-to-MCP token flow, and Local fallback parity approved.
- [x] Marked `LOCKED` in `docs/INDEX.md`; **Phase 0.3** unlocked.

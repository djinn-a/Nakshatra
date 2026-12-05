# NakshatraStudio — Agent Operating Manual

> **MANDATORY FIRST STEP:** Read `docs/INDEX.md` before doing anything. Never assume a phase is unlocked unless `docs/INDEX.md` explicitly marks it `ACTIVE`.

## Core Workflow (Strict Phase Gate)
Every micro-phase MUST follow this exact sequence:
1. **Discuss** — Review open gaps & edge cases with the user.
2. **Clean Gaps** — Resolve ambiguities, contradictions, and failure modes.
3. **Harden** — Confirm scalability, error handling, and clean interfaces.
4. **Lock** — Record final decisions in the phase doc and mark it `LOCKED` in `docs/INDEX.md`.
5. **Code / Verify** — Only execute code phases once all prerequisite Phase 0 contracts are `LOCKED`.

## Locked Architecture (Single Source of Truth)
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Backend & Auth:** Supabase (Postgres + Storage + Email/Password Auth) + automatic Local JSON/FS dev fallback when Supabase env vars are absent
- **Sections (Phase 1):** 8 signature live React sections with layout variants & typed F5 spec schemas
- **Visual References → Code-First Blueprint:** Zero DB image storage; build-time synced exact React (`.tsx`) + Tailwind CSS + resolved `:root`/surface theme CSS variables (`npm run sync:sources`)
- **MCP Server:** Read-only Remote Streamable HTTP (`/api/mcp`) with 4 sharp tools (`list_pages`, `get_page`, `get_section`, `get_page_handoff`) returning exact TSX + Tailwind + Theme CSS + H1–H5 prompts

## Engineering Rules (Non-Negotiable)
- **Single Responsibility & ≤ 50 Lines per Source File:** Split every module > 50 lines into focused subfolders (`components/`, `hooks/`, `lib/`, `types/`, `tools/`).
- **Variant-Per-Folder Architecture (Mandatory for All Section Variations):**
  ```text
  src/sections/<category>/
  ├── index.ts              # Lists all variants + points to thin view.tsx router
  ├── schema.ts             # Config schema + safe defaults
  ├── fields.ts / spec.ts   # Metadata & spec resolver
  ├── view.tsx              # Thin router: VARIANTS[variantId] ?? DefaultVariant
  └── variants/
      └── <variant-id>/     # 100% self-contained (index.tsx, components/, hooks/, styles/)
  ```
- **P0 Variant Onboarding Gate (Mandatory before adding ANY variation — zero-error guarantee):**
  1. **≤ 50 lines/file** across every `.tsx`, `.ts`, and `.module.css` file.
  2. **Unique SVG IDs:** Always use React `useId()` for any SVG `clipPath`, `mask`, or `gradient` ID (prevents Sidebar Thumbnail vs Live Canvas collisions).
  3. **Theme-Adaptive (Light & Dark):** Respect Light & Dark theme presets smoothly (`transition-colors duration-300`).
  4. **Zero Hardcoded Build Assets & Local-First Defaults:** Never hardcode `/_next/static/...` font/asset paths; use `next/font/google` and **always default to local `/assets/images/*.webp` images** unless the user explicitly asks for external/Unsplash URLs.
  5. **Backward-Safe Defaults:** Merge `{ ...DEFAULT_CONFIG, ...config }` inside every variant so existing saved pages never crash.
  6. **Mandatory Verification Gate:** Always run `npm run sync:sources`, `npm run typecheck`, and `npm run verify:1e` after adding a variant so Handoff & `/api/mcp` ship that exact variant's isolated TSX + CSS Modules with zero errors.
- **No False Precision (H1):** Never invent visual measurements; mark dynamic/unspecified properties explicitly.
- **Always Update `docs/INDEX.md`** when a phase status changes.

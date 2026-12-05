# Phase 3 — Interactive Section Library Showroom & Playground

**Status:** `DONE` _(Phases 3A–3E Implemented & Verified against 5-Pillar Quality Matrix)_

> **Product Boundary (Zero-Bloat Discipline):**
> - `/library` owns **Individual Sections & Variants** (14 categories / 28 live variants), interactive inspection, Motion Bridge X-Ray, 2-Up Variant Duel, Portable Code + AI Handoff, and Assemble Tray.
> - **Explicitly Excluded / Deferred:** No CMS `Live Props Lab` form, no redundant `Quick Eye` modal on `/library` cards, no 4-surface clutter on the Showroom top bar, and Full-Page Curated Recipes are reserved for the future `/templates` route.

---

## Architecture Contract (4-Layer Unidirectional DAG)

Dependencies flow **strictly downward** (`L4 → L3 → L2 → L1 → Core`). No circular imports, no direct `fetch`/`localStorage` inside presentational UI components, and **every source file MUST stay ≤ 50 lines**.

| Layer | Directory | Responsibility | Forbidden Imports |
| :--- | :--- | :--- | :--- |
| **L1 — Pure Domain** | `src/lib/library/*` | Catalog indexing, filtering, Motion Bridge graph resolution, Bundle DNA inspection, standalone Handoff builder | React, `window`, `document`, `fetch`, UI components |
| **L2 — State & Transport** | `src/hooks/*`, `src/lib/client/*` | `useAssembleTray` (`localStorage` + `ns:tray-change`), `useLibraryFilters` (URL sync + hotkeys), REST API helpers | UI components (`src/components/*`) |
| **L3 — Presentational UI** | `src/components/library/*` | Pure props-driven cards, toolbars, tabs, modals, reusable `StackPreviewStage` iframe host | `src/lib/db/*`, direct `fetch` (except via callback props) |
| **L4 — Route & Shell** | `src/app/library/*`, `*-shell.tsx` | RSC auth + initial projects fetch, thin composition roots wiring L2 hooks to L3 UI inside `AppShell` | Business logic / heavy domain transforms |

---

## Sub-Phase Execution Breakdown (3A → 3E)

Each sub-phase MUST pass its own exit gate + the **5-Pillar Quality Matrix** before advancing to the next sub-phase.

| Sub-Phase | Title | Exact Scope & File Ownership | Exit Verification Gate | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 3A** | **Core Protocols, Pure Domain (L1) & Navigation** | • Extend `src/types/preview.ts` + `src/app/preview/page.tsx` with `ns:preview-stack`<br>• Extend `src/lib/client/pages-api.ts` (`sections` on create + `listPagesApi` / `getPageApi`)<br>• Create L1 modules in `src/lib/library/`: `catalog-types.ts`, `build-catalog.ts`, `filter-catalog.ts`, `resolve-bridge-chain.ts`, `inspect-bundle-dna.ts`, `build-variant-handoff.ts`<br>• Update `app-nav-rail.tsx`, `app-shell.tsx`, `projects-shell.tsx`, `workspace-shell.tsx`, `studio-shell.tsx`, `section-library-panel.tsx` (global `<Link href="/library">` + `"Full Library ↗"`) | `npm run typecheck` + `≤ 50 lines/file` check + zero L1 React/DOM imports | `DONE` |
| **Phase 3B** | **Shared Engine, State Hooks (L2) & `/library` Showroom** | • Create `src/hooks/use-assemble-tray.ts` & `src/hooks/use-library-filters.ts`<br>• Create `src/components/library/shared/stack-preview-stage.tsx` (numeric `virtualWidth` `390`–`1440` + `ns:preview-stack`)<br>• Create `/library` RSC (`src/app/library/page.tsx`) + `library-showroom-shell.tsx`, `library-filter-bar.tsx`, `showroom-card.tsx`, `showroom-card-badges.tsx` | `npm run typecheck` + 0 iframes mounted on `/library` grid + `useInViewOnce` containment verified | `DONE` |
| **Phase 3C** | **Assemble Tray & 2-Up Variant Duel** | • Create `src/components/library/tray/`: `assemble-tray-dock.tsx`, `assemble-tray-drawer.tsx`, `tray-preview-modal.tsx`, `ship-to-project-modal.tsx` (Create New Page + Append to Existing Page)<br>• Create `src/components/library/duel/variant-duel-modal.tsx` (50/50 split synced iframes + winner CTA)<br>• Wire Tray & Duel into `LibraryShowroomShell` | `npm run typecheck` + Tray `localStorage` persistence + Create/Append Page API flow verified | `DONE` |
| **Phase 3D** | **Deep Playground (`/library/[category]/[variant]`)** | • Create `src/app/library/[category]/[variant]/page.tsx` (`notFound()` guard + RSC projects)<br>• Create `src/components/library/playground/`: `variant-playground-shell.tsx`, `playground-toolbar.tsx` (**Fluid Breakpoint Width Slider `390px ↔ 1440px`** + Tailwind badge), `playground-xray-tab.tsx` (**Live Token Swatches + Bundle DNA + F5 Spec**), `playground-code-tab.tsx` (VS Code file tree + Copy File/JSX/AI Prompt), `playground-bridge-tab.tsx` (**Motion Bridge X-Ray + Test Chain Live**) | `npm run typecheck` + `≤ 50 lines/file` + all 3 inspector tabs & fluid slider verified | `DONE` |
| **Phase 3E** | **Full Verification, Matrix Audit & Walkthrough** | • Run full build & contract suite (`npm run sync:sources`, `npm run typecheck`, `npm run verify:1e`, `npm run build`)<br>• Run automated line-count & layer-coupling audit across all Phase 3 files<br>• Browser E2E verification across all 5 user journeys + Walkthrough artifact + mark Phase 3 `DONE` in `docs/INDEX.md` | **100% PASS on all 5 pillars of the Quality Matrix below** | `DONE` |

---

## 5-Pillar Quantitative Evaluation Matrix

Every completed sub-phase (and the final Phase 3E sign-off) MUST be graded against these measurable criteria. **Any `FAIL` blocks phase sign-off.**

### 1. Code Quality
| Metric | Pass Threshold | How to Verify |
| :--- | :--- | :--- |
| TypeScript Strictness | **0 errors**, **0 `any`** in new files | `npm run typecheck` + grep for `: any` / `as any` in `src/lib/library`, `src/components/library`, `src/app/library` |
| Lint Hygiene | **0 ESLint errors / warnings** | `npm run lint` |
| Source Sync & Export Integrity | **100% pass** (`verify:1e`) | `npm run sync:sources && npm run verify:1e` |
| Production Build | **Clean Next.js build** (`/library` & `/library/[category]/[variant]` compiled) | `npm run build` |

### 2. Modular Implementation (Single Responsibility & Coupling)
| Metric | Pass Threshold | How to Verify |
| :--- | :--- | :--- |
| File Line Limit | **100% of new/edited Phase 3 files ≤ 50 lines** | PowerShell line-count check across `src/lib/library`, `src/components/library`, `src/app/library`, `src/hooks/use-assemble-tray.ts`, `src/hooks/use-library-filters.ts` |
| Layer Isolation (Low Coupling) | **0 React/DOM/fetch imports** in `src/lib/library/*`; **0 DB/repo imports** in `src/components/library/*` | Static import audit via `Select-String` |
| Single Responsibility | **≤ 1 exported component or focused utility group per file** | Code review per sub-phase |

### 3. Scalability
| Metric | Pass Threshold | How to Verify |
| :--- | :--- | :--- |
| Zero-Config Registry Discovery | Adding a 29th–200th section in `sectionRegistry` requires **0 edits** in `/library` | Verify `build-catalog.ts` reads dynamically from `sectionRegistry.list()` with zero hardcoded section lists |
| Zero-Iframe Grid Budget | **0 `<iframe>` elements** mounted on `/library` showroom grid; max **2 iframes** in Duel; **1 iframe** in Playground (even during fluid width resize) | DOM inspection / code verification |
| Deferred Heavy Payload | `SECTION_SOURCE_FILES` (~1.1MB) **never read/rendered** on `/library` grid cards; only invoked in Playground Code/X-Ray tabs | Verify `showroom-card.tsx` & `build-catalog.ts` do not import/clone `SECTION_SOURCE_FILES` content |
| Render Isolation | `React.memo` on `ShowroomCard` + `useInViewOnce("220px")` + CSS `contain: layout style paint` | Code inspection of `showroom-card.tsx` |

### 4. Maintainability
| Metric | Pass Threshold | How to Verify |
| :--- | :--- | :--- |
| Single Source of Truth | Uses existing `sectionRegistry`, `SECTION_SOURCE_FILES`, `renderSectionMarkdown`, `resolveSurfaceTokens`, and `/api/pages` — **0 duplicated registries or theme maps** | Import audit |
| Cross-Backend Compatibility | Assemble Tray shipping works identically on **Local JSON FS** and **Supabase Postgres** via existing `/api/pages` REST contract | Verify `ship-to-project-modal.tsx` uses `pages-api.ts` only |
| URL & Keyboard Ergonomics | Filter state synced to URL search params; `/` search focus, `T` global theme flip, `Esc` modal close | Interactive browser verification |

### 5. Effectiveness (User & PM Outcomes)
| Metric | Pass Threshold | How to Verify |
| :--- | :--- | :--- |
| Sidebar Fix | Clicking `Library` from `/`, `/projects/[id]`, and `/pages/[id]` navigates to `/library` (**never** opens Command Palette) | Live click test across all 3 routes |
| Breakpoint Coverage | Fluid Width Slider smoothly tests any width `390px ↔ 1440px` with live Tailwind breakpoint badge (`base`/`sm`/`md`/`lg`/`xl`/`2xl`) | Live drag test in Playground |
| Motion Bridge Discovery | `about:cards-reveal`, `projects:prelude-aperture`, and `projects:ascent-film` surface Bridge badges and successfully run **Test Chain Live** in `interactive` scroll mode | Live scroll test in Playground |
| End-to-End Conversion | Pinning 3 variants in Assemble Tray → Preview Full Stack → Ship to Project creates a real persisted Page and opens `/pages/[newPageId]` | Full E2E browser flow |
| Zero-Drift Handoff | Playground **X-Ray** renders live tokens + Bundle DNA for all 28 variants (including `amenities` with `fields: []`); **Code & AI** copies valid file source & H1–H5 Markdown | Live test on `amenities:tabbed-accordion` & `projects:ascent-film` |

---

## Sub-Phase Scorecard Log (Updated After Each Sub-Phase)

| Sub-Phase | Code Quality | Modularity (≤50L) | Scalability | Maintainability | Effectiveness | Sign-Off |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **3A** | PASS (`tsc` 0 err, 0 `any`) | PASS (16/16 files ≤50L) | PASS (O(1) cache, deferred source) | PASS (0 dupes, single SoT) | PASS (global `/library` link) | `DONE` |
| **3B** | PASS (`tsc` 0 err, 0 `any`) | PASS (10/10 files ≤50L) | PASS (0 iframes on grid, memo + InView) | PASS (URL sync + `/` & `T` hotkeys) | PASS (`/library` live showroom) | `DONE` |
| **3C** | PASS (`tsc` 0 err, 0 `any`) | PASS (11/11 files ≤50L) | PASS (max 2 iframes in Duel) | PASS (REST-only Ship flow) | PASS (Tray + Duel + Ship live) | `DONE` |
| **3D** | PASS (`tsc` 0 err, 0 `any`) | PASS (8/8 files ≤50L) | PASS (1 iframe + fluid slider) | PASS (H1-H5 + F5 Spec SoT) | PASS (X-Ray, Code, Bridge live) | `DONE` |
| **3E** | PASS (`sync`+`tsc`+`1e`+compile) | PASS (40/40 files ≤50L, 0 viol.) | PASS (0 grid iframes, deferred src) | PASS (0 dupes, local+Supabase REST) | PASS (All 5 user journeys ready) | `DONE` |

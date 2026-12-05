# Phase 0.3 — Section Specs & 1440px Capture Contract

**Status:** `LOCKED` _(Approved by Product Owner)_

## 1. Objective
Lock the plug-in **Section Registry contract**, **H1-compliant dynamic `SectionSpec` schema**, **Phase 1 Direct Asset Upload policy**, and **client-side `modern-screenshot` 1440px WebP reference pipeline** — without AI-authored section JSX/CSS (user supplies custom section code & CSS in Phase 1).

## 2. Locked Decisions (All 5 Gaps Resolved)

1. **Plug-in Section Contract (`defineSection` + `SectionRegistry`):**
   - **User owns 100% of section JSX & CSS** (CSS Modules, Tailwind, or plain CSS); zero AI-generated section markup in Phase 0.3.
   - `SectionDefinition<TConfig>` requires typed `variants`, bounded 2-level `fields` (`"text" | "textarea" | "url" | "boolean" | "string-list" | "item-list" | "asset"` with `defaultItem`, `minItems`, `maxItems`), co-located Zod `configSchema`, `defaultConfig`, `resolveSpec(ctx)`, and optional `Component`.
   - `defineSection()` validates `defaultConfig`, unique variant IDs, and max field nesting depth ≤ 2 at registration time.
   - Optional CSS custom property bridge (`surfaceToCssVars` → `--ns-bg`, `--ns-fg`, `--ns-muted`, `--ns-card`, `--ns-border`, `--ns-accent`, `--ns-accent-fg`, `--ns-radius`, `--ns-font-display`, `--ns-font-body`) lets user CSS opt into Theme Presets & Surfaces automatically.
2. **H1-Compliant Dynamic `SectionSpec` (`F5`):**
   - Replaced static `specs` with pure `resolveSpec({ variantId, config, theme, surface, resolvedTokens })`.
   - Every field uses `AuthorityField<T>` (`verified | visual-ref | unspecified`), covering `layout`, `containerWidth`, `heightPolicy`, `alignment`, `spacing`, `typography`, `colors`, `borders`, `effects`, `media` (`aspectRatio`, `placement`, `assetStatus`), `elementHierarchy`, and `responsiveRules`. Zero invented pixel values.
3. **Zero-CORS Asset Policy (Direct Upload + Self-Hosted Defaults):**
   - Default assets are self-hosted in `public/assets/placeholders/*.svg` (`assetStatus: "placeholder"`).
   - User images use **Direct Asset Upload** in Phase 1 (`image/png`, `image/jpeg`, `image/webp`, max `2 MB`, SVG uploads disallowed to prevent XSS) stored at `{ownerId}/{pageId}/assets/{assetId}.{ext}` via `ReferenceStorage`.
   - External HTTP/HTTPS URLs are disallowed in Phase 1 (eliminates CORS canvas tainting & SSRF completely); invalid/external refs fall back to `/assets/placeholders/missing.svg` with `assetStatus: "missing"`.
4. **Hash-Skipped Batched Capture (`F6.3`):**
   - `0` captures while dragging/arranging sections (zero UI lag, zero DB spam).
   - Capture runs on **explicit Save / Handoff Open** via `planBatchCapture(page)`: skips any section where `section.referenceHash === computeSectionHash(section, themePresetId)` (**0 section captures on pure reorder!**), captures `1` full-page reference if `fullPageReferenceHash !== compositionHash`, and persists all updated pointers in **1 single batched DB call**.
   - Future inline edit UI works with zero refactor (content edits change `sectionHash` → only edited sections re-capture). Stale Badge + MCP `IntegrityEnvelope` protect against uncaptured states.
5. **Image Format, DPR Scale & Size Budget:**
   - **`WebP` @ `1x` DPR** (`1440px` exact viewport width, `quality: 0.85`).
   - Deterministic paths aligned to `{ownerId}/{pageId}/full.webp` and `{ownerId}/{pageId}/sections/{instanceId}.webp`.
   - `CAPTURE_BUDGET`: Section `≤ 400 KB` target / `1 MB` hard cap; Full-page `≤ 1.2 MB` target / `2.5 MB` hard cap.

## 3. Deliverables (Locked)

- Types: `src/types/{section-field,section-spec,section,asset,capture,storage}.ts`.
- Plug-in Registry & Helpers: `src/lib/registry/{define-section,section-registry}.ts`, `src/lib/capture/{capture-planner,capture-budget}.ts`, `src/lib/assets/asset-resolver.ts`.
- Storage Path Alignment: `src/lib/storage/reference-paths.ts` (`.webp` + uploaded `assets/`).
- Automated Contract Verification: `npm run verify:0.3`.

## 4. Exit Gate (Completed)

- [x] All 5 gaps discussed, hardened, and resolved with Product Owner.
- [x] Zero-CORS direct upload policy, hash-skipped batched capture, and WebP 1x budgets approved.
- [x] Marked `LOCKED` in `docs/INDEX.md`; **Phase 0.4** unlocked.

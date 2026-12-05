# Phase 5 — Universal Text-Only Content Editing (110 Variants / 22 Categories)

> **Status:** `DONE`

## Locked Decisions
1. **Hybrid Editing UX:** Direct inline double-click editing (`contentEditable="plaintext-only"`) inside `/preview` + synced 4-tab `CompositionInspector` (`Content` tab) for full reachability across hidden drawers, accordions, tabs, and scroll-choreographed sections.
2. **Hybrid Core Engine:** Build-time TypeScript AST Text Manifest (`scripts/lib/extract-text-manifest.ts` hooked into `npm run sync:sources`) + direct `section.config` binding + scoped runtime `TextOverrideLayer` (`TreeWalker` + conditional `MutationObserver` only on edited sections).
3. **Zero-Migration Persistence:** Per-variant overrides stored under `section.config.__textOverridesByVariant[variantId]` (preserving edits across variant switches) + shared category `config` carryover + per-slot & per-section **Reset Text**.
4. **Strict Text-Only Boundaries:** Plain text + optional `Shift+Enter` line breaks (`\n`). Zero HTML/rich-text injection, zero extra dependencies.
5. **AI Handoff & `/api/mcp` Bake-In:** `applyTextOverridesToFiles()` bakes customized copy directly into exported `.tsx`/`.ts` files using reverse-offset AST spans with TS/JSX-safe escaping, strips internal `__textOverridesByVariant` from exported `config`, and appends a **Customized Copy Summary**.

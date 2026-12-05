# Phase 1B — Studio UI & 8 Signature Sections

**Status:** `DONE` _(Implemented & Verified)_

## 1. Locked Architecture Decisions
1. **8 Signature Sections (`Strict Contract + Swappable View Slot`):**
   - Each section in `src/sections/<name>/` splits cleanly into:
     - **Contract Layer:** `schema.ts` (Zod + realistic H4 defaults), `fields.ts` (bounded depth ≤ 2), `spec.ts` (pure H1 `resolveSpec`), `index.ts` (`defineSection`).
     - **Swappable View Slot:** `view.tsx` — pure presentational React component consuming only `SectionRendererProps<TConfig>` and `--ns-*` CSS variables. Replace `view.tsx` anytime with custom JSX/CSS with zero refactor.
2. **Routing & SSR Hydration:**
   - `/` — **F1 Page Workspace** (SSR initial page list, Create Blank/Preset modal, Rename, Duplicate, Delete confirm).
   - `/pages/[pageId]` — **3-Pane Composition Studio** (SSR initial page + `notFound()` guard + `?section=` URL sync).
3. **Composition-Only Inspector (`F4`):**
   - Right panel provides Layout Variant switcher, Surface Override (`inherit | light | dark | accent`), quick section actions, and a Read-Only H1 `SectionSpec` inspector with `authority` badges.
   - **Zero section text/content/asset editing** in Phase 1B. Self-hosted SVG placeholders live in `public/assets/placeholders/*.svg`.
4. **Native HTML5 Drag-and-Drop + Keyboard Reorder (`F3`):**
   - Zero extra npm dependencies: native HTML5 drag handle + drop-line indicator + Move Up/Down buttons + `Alt+↑` / `Alt+↓` + `Delete` shortcuts.
5. **Single-Flight Auto-Save + Undo/Redo (`F9`):**
   - Debounced `600ms` single-flight `PUT /api/pages/[pageId]`, explicit `Save` (`Ctrl+S`), Undo/Redo (`Ctrl+Z` / `Ctrl+Shift+Z`), Error Retry, `409 VERSION_CONFLICT` Reload/Overwrite banner, and `beforeunload` unsaved guard.

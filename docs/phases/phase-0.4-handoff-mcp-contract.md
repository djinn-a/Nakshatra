# Phase 0.4 — AI Handoff & `/api/mcp` Contract

**Status:** `LOCKED` _(Approved by Product Owner)_

## 1. Objective

Lock the **F7 AI Handoff Package** (`schemaVersion: "1.0"` JSON + H1–H5 Markdown prompt + auto-extracted `missingInfo[]` manifest) and the **F8 Read-Only Remote Streamable HTTP `/api/mcp`** protocol contract so Cursor, Claude, and Antigravity can reliably discover pages, read exact specs, and view `1440px` WebP reference images without timeouts or payload failures.

## 2. Locked Decisions (All 5 Gaps Resolved)

1. **Budget-Guarded Hybrid Payload (`get_page_handoff`):**
   - `get_page_handoff` accepts `includeImage?: boolean` (default `true`) and returns specs + Markdown prompt + all section URLs + 1 full-page `image/webp` base64 inline.
   - Auto-guardrail (`MCP_PAYLOAD_BUDGET.inlineImageMaxBytes = 1_500_000` bytes raw / `~2 MB` base64): if raw WebP exceeds `1.5 MB`, inline base64 is omitted cleanly (`imageDelivery: "omitted-over-budget"`) with URL + hint to call `get_section_reference`. Preserves Phase 0.3 WebP `@ 0.85` quality.
2. **Graceful Degradation + Per-Section Integrity (`F8.10`):**
   - `get_page` and `get_page_handoff` never crash on stale/missing captures; they return latest verified specs + page `IntegrityEnvelope` + per-section `referenceStatus` (`fresh | stale | missing`) — matching Phase 1's reorder/theme-only workflow where section captures remain `fresh` even when full-page capture becomes `stale`.
   - `get_page_reference` and `get_section_reference` return `REFERENCE_UNAVAILABLE` when `missing`, or image + `stale` warning when `stale`. Empty 0-section page handoff returns `COMPOSITION_EMPTY`.
3. **MCP Authentication, Token Alignment & CORS:**
   - Aligned to Phase 0.2 tokens: `Authorization: Bearer nk_live_*` (prod) and `nk_local_dev` (local); draft `nks_*` prefix retired.
   - Strict Bearer auth enforced everywhere by default; headerless local bypass (`LOCAL_MCP_ALLOW_UNAUTHENTICATED=true`) permitted **only** when `authMode === "local"` AND `NODE_ENV !== "production"`.
   - CORS configured via `MCP_ALLOWED_ORIGINS` (default `*`) on `POST` + `OPTIONS`; `Cache-Control: no-store` enforced on all responses.
4. **Canonical F7 Handoff Builder (`F7.4` & `H1–H5`):**
   - Single pure builder (`buildPageHandoff` / `buildSectionHandoff`) produces typed `schemaVersion: "1.0"` JSON first and renders the 5-block H1–H5 Markdown directly from it (zero drift between UI Copy & `/api/mcp`).
   - DRY page theme tokens declared once at top; **auto-extracted `missingInfo[]`** H5 manifest scans every `unspecified` field, `missing` asset, and `stale`/`missing` capture.
5. **Hardened 2-Layer Error Taxonomy & Pure Stateless Streamable HTTP (`F8.10`):**
   - HTTP Layer: `400` (malformed JSON), `401` (auth), `405` (`Allow: POST, OPTIONS` — zero hanging SSE streams on serverless).
   - MCP Tool Layer: `isError: true` + structured `{ code, message, recoveryHint, retryable, requestId? }` across `UNAUTHORIZED`, `PAGE_NOT_FOUND`, `SECTION_NOT_FOUND`, `REFERENCE_UNAVAILABLE`, `COMPOSITION_EMPTY`, `INVALID_INPUT`, `INTERNAL_ERROR` (zero stack-trace leaks).

## 3. Deliverables (Locked)

- Types: `src/types/{handoff,handoff-package,mcp}.ts`.
- Canonical F7 Handoff Builder: `src/lib/handoff/{build-handoff,build-section-item,extract-missing-info,extract-section-missing,render-handoff-markdown,render-section-markdown,index}.ts`.
- F8 MCP Protocol Guardrails & Schemas: `src/lib/mcp/{mcp-budget,mcp-errors,mcp-auth-policy,mcp-tool-schemas,index}.ts`.
- Automated Contract Verification: `npm run verify:0.4`.

## 4. Exit Gate (Completed)

- [x] All 5 gaps discussed, hardened, and resolved with Product Owner.
- [x] All 6 read-only MCP tool schemas, payload budgets, auth & error taxonomy approved.
- [x] Marked `LOCKED` in `docs/INDEX.md` — **Phase 1A Coding Unlocked!**

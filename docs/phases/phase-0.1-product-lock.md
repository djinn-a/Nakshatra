# Phase 0.1 — Product Truth & PRD Lock

**Status:** `ACTIVE`
**Owner:** Product Owner + Architect Agent

## 1. Objective

Challenge and validate every core product assumption, resolve PRD contradictions, stress-test the 10 user scenarios (`F0.5`), and lock `docs/PRD.md` before designing data or API contracts.

## 2. Locked Inputs

- High-level vision: Visual UI composition workspace + structured AI handoff + read-only `/api/mcp`.
- Locked stack: Next.js (App Router) + Tailwind CSS + Supabase (with local JSON fallback) + 8 signature sections + client-side `modern-screenshot` + Remote Streamable HTTP `/api/mcp`.

## 3. Open Gaps & Edge Cases to Clean (Discuss First)

1. **Starter Presets vs. Empty Page (`F1.1`):** Should "Create Page" include 1 starter template (e.g., _SaaS Homepage_ pre-loaded with 5 sections) so new users feel immediate value in < 2 minutes?
2. **H2 Conflict Resolution Rule:** When a structured visual spec (e.g., `gap: 24px`) and the captured `1440px` PNG visually differ slightly (e.g., font fallback), which exact property classes defer to Specs vs. Visual Reference?
3. **10 User Scenarios Stress Test (`F0.5`):** Confirm expected failure behavior for:
   - Missing/broken external image asset in a section.
   - User edits a section and immediately hits MCP before re-capturing the screenshot (stale reference policy).
   - User asks AI to reproduce at a mobile viewport when only a `1440px` desktop reference exists.
4. **Workspace Multi-Style Rule:** Can a user mix dark and light sections on the same page in Phase 1, or does each section carry a simple `theme: "light" | "dark"` toggle?

## 4. Scalability & Robustness Requirements

- Zero ambiguous "AI magic" promises in `PRD.md`.
- Every P0 feature maps 1-to-1 to a measurable acceptance criterion.

## 5. Deliverables

- Cleaned & finalized `docs/PRD.md`.
- Recorded decisions for all 4 gaps above in this document.

## 6. Exit Gate (Approval Criteria)

- [ ] All 4 open gaps above discussed and resolved with the Product Owner.
- [ ] All 10 user scenarios (`F0.5`) have explicit pass/fallback behaviors.
- [ ] Product Owner approves marking **Phase 0.1** as `LOCKED` in `docs/INDEX.md`.

mltb and kiya pros and cons hai do we have the more robust option and also make sure to tell me all the edge case

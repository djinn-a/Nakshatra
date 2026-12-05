# NakshatraStudio — Master Phase Tracker

> **Single Source of Truth for Agents & Humans.**
> Only work on the phase marked `ACTIVE`. Do not write application code until `Phase 0.4` is `LOCKED`.

## Core Documents

- [AGENTS.md](../AGENTS.md) — Mandatory agent rules & operating protocol
- [PRD.md](./PRD.md) — Consolidated Master Product Requirements Document

## Phase Status Board

| Phase           | Title                                   | Status               | Spec File                                                                           |
| --------------- | --------------------------------------- | -------------------- | ----------------------------------------------------------------------------------- |
| **Phase 0.1**   | Product Truth & PRD Lock + Foundation   | `DONE`               | [phase-0.1-product-lock.md](./phases/phase-0.1-product-lock.md)                     |
| **Phase 0.2**   | Data, Storage & Auth Contract           | `LOCKED`             | [phase-0.2-data-auth-contract.md](./phases/phase-0.2-data-auth-contract.md)         |
| **Phase 0.3**   | Section Specs & 1440px Capture Contract | `LOCKED`             | [phase-0.3-specs-capture-contract.md](./phases/phase-0.3-specs-capture-contract.md) |
| **Phase 0.4**   | AI Handoff & `/api/mcp` Contract        | `LOCKED`             | [phase-0.4-handoff-mcp-contract.md](./phases/phase-0.4-handoff-mcp-contract.md)     |
| **Phase 1A–1E** | Phase 1 Build Roadmap                   | `DONE`               | [phase-1-roadmap.md](./phases/phase-1-roadmap.md)                                   |
| **Phase 2A**    | Unified Iframe Engine & Compose Mode    | `DONE`               | Hybrid 1440px/768px/390px `/preview` iframe + Eye Modal Frame 0 + Smart Interaction |
| **Phase 2B**    | Section Geometry & 100svh Parity Audit  | `DONE`               | `film-triptych` `cqi` + `100svh` static-preview parity across all 5 variants        |
| **Phase 2C–2D** | Code-First Handoff & Onboarding Linter  | `DONE`               | Per-file `tsx`/`ts`/`css` + `schema.ts` + Fonts + `verify:1e` scroll-timeline lint  |
| **Phase 2E**    | Portable Export Contract & Handoff Gate | `DONE`               | Sanitized portable exports, Export Manifest, MCP dedup & all-23 isolated `tsc` gate |
| **Phase 3A–3E** | Interactive Section Library & Playground| `DONE`               | [phase-3-interactive-library.md](./phases/phase-3-interactive-library.md)           |
| **Phase 4A–4E** | Prototype Backend & Supabase Readiness  | `DONE`               | [phase-4-supabase-prototype-readiness.md](./phases/phase-4-supabase-prototype-readiness.md) |
| **Phase 5**     | Universal Text-Only Content Editing     | `DONE`               | [phase-5-text-editing.md](./phases/phase-5-text-editing.md)                         |

## Status Legend

- `ACTIVE` — Currently being discussed, gap-cleaned, and hardened.
- `LOCKED` — Approved by Product Owner; immutable contract for downstream phases.
- `UPCOMING` — Queued; do not start until the previous phase is `LOCKED`.
- `BLOCKED_BY_PHASE_0` — Coding phases; strictly locked until `Phase 0.4` is `LOCKED`.
- `DONE` — Implemented and verified against acceptance criteria.

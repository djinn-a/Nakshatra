# NakshatraStudio — Master Product Requirements Document (PRD)

**Product Tagline:** *Compose. Connect. Reproduce.*
**Version:** 1.1 (Phase 0.1 `LOCKED` — Pending Phase 0.2–0.4 Technical Contracts)

---

## 1. Product Vision & Positioning
Build a visual UI composition platform that enables designers, frontend developers, and UI teams to assemble complete web pages from reusable, live-rendered UI sections, manage multiple page compositions, and hand them off to AI coding agents with structured specifications, `1440px` visual references, and direct MCP access so agents reproduce the intended UI with high visual fidelity.

### The Core Problem
Building websites with AI agents currently breaks across three disconnected steps:
1. **Design:** Collecting scattered references or starting from a blank canvas.
2. **Composition:** No dedicated workspace to assemble reusable sections into coherent full-page layouts.
3. **Implementation (Fidelity Loss):** AI agents receive vague prompts or disconnected screenshots, causing improvised layouts, missing assets, and endless correction loops.

### Non-Goals for Phase 1
- Competing with Figma (no freehand drawing, arbitrary drag-resizing, or custom layer trees).
- Production website hosting, backend generation, or automated deployment.
- Replacing the user's AI coding agent or supporting arbitrary frameworks on Day 1.
- Universal `1px` cross-browser accuracy guarantees (precision is measurable and progressive across Phases 1 → 3).
- Projects hierarchy, team collaboration/permissions, or animation authoring (deferred to Phase 2).
- Write operations on MCP (Phase 1 MCP is strictly **read-only**).

---

## 2. Locked Technical Direction (From Architectural Alignment)
- **App Framework:** Next.js (App Router) + TypeScript + Tailwind CSS.
- **Persistence & Storage:** Supabase (Postgres + Storage) behind a clean Repository/Storage adapter, with an automatic **Local JSON + Filesystem fallback** so the full app and `/api/mcp` work locally before Supabase keys are added.
- **Authentication:** Clean Email + Password Auth base (Supabase Auth + local dev mode bypass) without blocking Phase 1 workspace speed.
- **Section Rendering:** Live React components paired with typed, authoritative visual spec schemas (zero fake precision).
- **Initial Section Inventory:** Ultra-lean **8 signature sections** (`Hero`, `Features`, `About`, `Testimonials`, `Pricing`, `FAQ`, `CTA`, `Footer`) with genuine layout variants to validate the full pipeline before scaling to 25–35 sections.
- **Visual References → Code-First Blueprint:** Zero DB image storage; build-time synced exact React (`.tsx`) + Tailwind CSS + resolved `:root`/surface theme CSS variables (`npm run sync:sources`) delivering 100% deterministic Desktop/Tablet/Mobile reproduction.
- **MCP Server:** Remote Streamable HTTP (`/api/mcp`) inside Next.js, read-only, 4 sharp tools (`list_pages`, `get_page`, `get_section`, `get_page_handoff`), returning exact TSX + Tailwind + Theme CSS + H1–H5 prompts.

---

## 3. Target Users
1. **UI Designer:** Assembles pages quickly from reusable sections and hands off structured intent.
2. **Frontend Developer:** Feeds AI agents authoritative visual specs, references, and MCP context to stop layout hallucination.
3. **Product / UI Team:** Explores and compares multiple page layouts cleanly.
4. **AI-First Builder (Secondary):** Builds visually coherent pages without deep design tooling skills.

---

## 4. Core Product Model
- **Section:** A reusable, live-rendered UI block (`Hero`, `Features`, etc.) with distinct layout variants and typed specs.
- **Page:** An ordered vertical composition of configured sections representing a complete web page.
- **Workspace:** Flat Phase 1 environment to create, view, rename, duplicate, and delete pages (Projects deferred to Phase 2).
- **Handoff Package:** Authoritative bundle of structured prompt, visual specs, content, assets, constraints, and `1440px` references.
- **MCP Connection:** Read-only Remote Streamable HTTP endpoint (`/api/mcp`) allowing AI agents to retrieve pages, sections, visual references, and complete handoffs directly.

---

## 5. Phase 1 Functional Requirements (P0)

### F1. Page Workspace & Management
- **F1.1 Create Page:** Name page, start with **Blank Page** or 1 **Recipe-based `SaaS Homepage` starter** (dynamically hydrated from live Section Registry — zero schema drift), enter composition board immediately.
- **F1.1b Page Theme Presets:** Choose from 3 curated CSS-token packs (`minimal-light`, `midnight-dark`, `editorial-warm`) with per-section semantic surface overrides (`inherit | light | dark | accent`).
- **F1.2 View All Pages:** Visual cards showing thumbnail preview, name, section count, last modified, save/reference status.
- **F1.3 Rename:** Rename without losing composition or breaking references.
- **F1.4 Duplicate:** Deep, independent clone of ordering, selections, configs, and settings.
- **F1.5 Delete:** Explicit confirmation dialog to prevent accidental loss.
- **F1.6 Reopen & Edit:** Restore exact saved composition state.

### F2. Visual Section Library
- **F2.1 Initial 8 Signature Sections:** `Hero`, `Features`, `About`, `Testimonials`, `Pricing`, `FAQ`, `CTA`, `Footer` (expandable via plug-in registry to 25–35+).
- **F2.2 True Visual Previews:** Live scaled component previews showing real layout, typography, imagery, and proportions (never abstract icon+label cards).
- **F2.3–F2.5 Browsing & Preview-Before-Add:** Category browsing, inspection preview, and one-click add to page.

### F3. Visual Composition Board (Core Feature)
- **F3.1 Vertical Live Composition:** Renders the page as a coherent website with clear section boundaries and selection state.
- **F3.2–F3.6 Manipulation:** Add (default append to end), intuitive Reorder (drag + move up/down with clear target feedback), Remove (non-destructive to library), Select, and contextual section actions (Configure, Duplicate, Remove, Section Handoff).
- **F3.7 Empty State:** Guided empty canvas directing the user to add their first section.
- **F3.8 State Integrity:** Preserves section IDs, order, variants, configs, and `compositionHash`.

### F4. Controlled Section Configuration
- **F4.1–F4.3 Scoped Editing:** Each section exposes only relevant fields (headings, descriptions, CTAs, items, images) without becoming a bloated Figma clone. Edits update the board, specs, and handoff live.
- **F4.4 Placeholders:** Clear, realistic default placeholders; never silently omit required elements.
- **F4.5 Layout Variants:** Genuine structural layout variants (e.g., Hero: `split-right`, `split-left`, `centered`, `overlay`).

### F5. Visual Specifications (Authoritative, Zero Fake Precision)
- **F5.1 Section Specs:** Layout type, container width, height policy, alignment, spacing tokens, typography tokens, color tokens, borders, effects, media aspect/placement, element hierarchy, responsive breakpoints.
- **F5.2 Page Specs:** Section order, boundaries, reference viewport (`1440px`), page-level constraints, consistency rules.
- **F5.3 Integrity:** Derived from actual section code/tokens; dynamic values explicitly labeled (e.g., `natural / auto`).

### F6. Visual Reference Generation & Access
- **F6.1–F6.2 References:** Individual section reference + full-page vertical reference at `1440px` desktop viewport.
- **F6.3 Reference Integrity (2-Layer Defense):** (1) Debounced auto-capture on save per changed section keeps references fresh; (2) Integrity Envelope (`fresh | stale | missing`) tied to `compositionHash` guarantees outdated screenshots are never served silently.
- **F6.4–F6.5 Accessibility & Viewport:** Stored and retrievable without manual user screenshotting; `1440px` desktop viewport documented; mobile layout behavior communicated via explicit Tailwind `responsiveRules` with `mobileReference: "unspecified"`.

### F7. AI Handoff Package
- **F7.1–F7.2 Single-Section & Full-Page Handoff:** Includes identity, visual reference, specs, content, assets, structure, constraints, responsive rules, and reproduction instructions.
- **F7.4–F7.5 Composition-Specific Prompt:** Enforces Fidelity Rules `H1–H5` (Reproduction Mode by default).
- **F7.6–F7.8 Inspect & One-Click Copy:** Full preview before copy; never claims unavailable data.

### F8. Read-Only Remote MCP Server (`/api/mcp`)
- **F8.1 Connection UX:** Clear in-app setup guide with `/api/mcp` URL, Bearer token instructions, supported clients (Cursor, Claude, Antigravity), and explicit limitations.
- **F8.2–F8.7 6 Read-Only Tools:**
  - `list_pages`
  - `get_page`
  - `get_section`
  - `get_page_reference` (returns native base64 `image` block + URL)
  - `get_section_reference` (returns native base64 `image` block + URL)
  - `get_page_handoff`
- **F8.8–F8.10 Boundaries & Errors:** Strictly read-only; meaningful, recoverable error messages for missing pages/sections/references or invalid auth.
- **F8.12 Real Agent Validation:** Must be validated end-to-end with a real MCP client, not only unit mocks.

### F9. Persistence & Composition Integrity
- Auto-save / explicit save feedback (`Saved`, `Saving...`, `Unsaved`, `Error`), recovery protection, independent page duplication, and guaranteed handoff-to-composition consistency via `compositionHash`.

### F10. UX Quality & Accessibility
- Desktop-first composition board (adaptive laptop; read/browse on tablet/mobile), clear feedback toasts, designed empty/loading/error states, keyboard-accessible controls, readable contrast, and focus rings.

---

## 6. Handoff Quality Rules (Mandatory Product Requirements)
- **H1. No False Precision:** Mark unknown or dynamic values explicitly as `unspecified` or `auto/approximate`.
- **H2. Reference Hierarchy (Per-Field Authority Tags):** Every spec field carries an explicit `authority` tag: `"verified"` (Structured Specs win 100%), `"visual-ref"` (`1440px` PNG wins for spatial feel/crop/natural height), or `"unspecified"` (H5 triggers — AI flags rather than inventing).
- **H3. No Unrequested Redesign:** Reproduction Mode is the Phase 1 default.
- **H4. Preserve Composition:** Do not reorder, add, remove sections, replace assets, or invent content unless explicitly requested.
- **H5. Report Missing Information:** Flag missing/conflicting info rather than silently guessing.

---

## 7. Success Metrics (Validation Targets)
- **Primary Metric:** Successful page composition-to-handoff rate.
- **Targets (for Phase 1E validation):** Create page + first section < 2 min; 5-section composition < 10 min; handoff generation < 30s; MCP retrieval success ≥ 90% across tested scenarios.

---

## 8. Post-Phase 1 Roadmap (Deferred)
- **Phase 2 (Expansion):** Projects (`F11`), Expanded Customization (`F12`), Design Systems (`F13`), Multi-Viewport Responsive References (`F14`), Visual Comparison (`F15`), Interaction Specs (`F16`), Collaboration (`F17`).
- **Phase 3 (Fidelity Loop):** Automated Visual Verification via Playwright (`F18`), AI Correction Workflow (`F19–F20`), Extended MCP (`F21`), AI-Assisted Composition (`F22`).

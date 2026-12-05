import type { LayoutRecipe, PhaseMeta } from "./studio-composition-types";

export type { LayoutRecipe, LayoutRecipeId, MotionPhase, PhaseMeta } from "./studio-composition-types";

export const MOTION_PHASES: readonly PhaseMeta[] = [
  { id: "drift", step: "01", label: "Drift", caption: "Unanchored prompt fragments" },
  { id: "lock", step: "02", label: "Lock", caption: "27-Nakshatra 1:1 grid snap" },
  { id: "unfold", step: "03", label: "Unfold", caption: "Visual UI & code dual strata" },
  { id: "handoff", step: "04", label: "Handoff", caption: "Zero-drift MCP delivery" },
] as const;

export const LAYOUT_RECIPES: readonly LayoutRecipe[] = [
  {
    id: "hero",
    label: "SaaS Hero",
    coordinate: "ASHWINI · 04°12′",
    viewport: "1440px Desktop",
    mcpAction: "mcp://get_section(hero/observatory)",
    componentTag: "<HeroObservatory variant=\"split-editorial\" />",
    tailwindClasses: "grid-cols-12 gap-8 px-10 py-24 max-w-6xl mx-auto",
    themeToken: "--surface-obsidian: #0B0E15; --accent-brass: #E8B758;",
    copyCode: `<HeroObservatory variant="split-editorial" className="grid-cols-12 gap-8 px-10 py-24 max-w-6xl mx-auto" />`,
  },
  {
    id: "bento",
    label: "Bento Grid",
    coordinate: "ROHINI · 13°20′",
    viewport: "1280px Bento",
    mcpAction: "mcp://get_section(features/bento-3col)",
    componentTag: "<BentoShowcase variant=\"asymmetric-3col\" />",
    tailwindClasses: "grid-cols-3 gap-5 p-8 rounded-2xl border-white/10",
    themeToken: "--surface-card: #0F131D; --accent-brass: #E8B758;",
    copyCode: `<BentoShowcase variant="asymmetric-3col" className="grid-cols-3 gap-5 p-8 rounded-2xl border-white/10" />`,
  },
  {
    id: "mobile",
    label: "Mobile App",
    coordinate: "REVATI · 26°40′",
    viewport: "390px Mobile",
    mcpAction: "mcp://get_section(hero/mobile-stack)",
    componentTag: "<MobileStackView variant=\"compact-card\" />",
    tailwindClasses: "flex-col gap-4 px-5 py-10 max-w-[390px] mx-auto",
    themeToken: "--surface-mobile: #0D1018; --accent-brass: #E8B758;",
    copyCode: `<MobileStackView variant="compact-card" className="flex-col gap-4 px-5 py-10 max-w-[390px] mx-auto" />`,
  },
] as const;


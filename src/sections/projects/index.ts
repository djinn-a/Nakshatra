import { defineSection } from "@/lib/registry";
import { PROJECTS_FIELDS } from "./fields";
import { PROJECTS_DEFAULT_CONFIG, projectsConfigSchema } from "./schema";
import { resolveProjectsSpec } from "./spec";

export const projectsSection = defineSection({
  id: "projects",
  name: "Projects",
  category: "projects",
  description: "Pure-CSS scroll-driven editorial showcase sections with zero JS scroll listeners.",
  variants: [
    { id: "lifestyle-stack", label: "Lifestyle Stack", layoutSummary: "Fluid Ink header + 5-card full-screen vertical scroll deck" },
    { id: "enclave-manifesto", label: "Enclave Manifesto", layoutSummary: "6-chapter diagonal card-relay with warm-canvas morph & editorial copy" },
    { id: "film-triptych", label: "Film Triptych", layoutSummary: "Zero-JS Build · Live · Stay 3-panel fluid accordion with gold stats bar" },
    { id: "related-projects", label: "Related Projects", layoutSummary: "2-column editorial project grid + mobile snap-carousel with frosted-glass Coming Soon teaser" },
    {
      id: "prelude-aperture",
      label: "Prelude Aperture",
      layoutSummary: "Docked editorial header + center portrait aperture + 3-pillar showcase (auto-bridges from any preceding card emitter)",
      motionBridge: { consumes: ["card"], emits: ["curtain"], timelineScopes: ["--ns-pf"] },
    },
    {
      id: "ascent-film",
      label: "Ascent Film",
      layoutSummary: "880svh 4-chapter scroll-film (Poster · Ground · Dwelling · Sealed Horizon) with Auto-Adjacent Curtain Lift",
      motionBridge: { consumes: ["curtain"], timelineScopes: ["--ns-pf-projects"] },
    },
  ],
  fields: PROJECTS_FIELDS,
  configSchema: projectsConfigSchema,
  defaultConfig: PROJECTS_DEFAULT_CONFIG,
  resolveSpec: resolveProjectsSpec,
});

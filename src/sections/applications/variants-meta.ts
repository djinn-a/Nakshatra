// Single responsibility: Applications section variant catalog metadata.
import type { SectionVariantMeta } from "@/types";

export const APPLICATIONS_VARIANTS_META: SectionVariantMeta[] = [
  { id: "split-numbered-grid", label: "Split Numbered Grid", layoutSummary: "Centered eyebrow/heading + responsive 358px/578px showcase image alongside a persistent 2-col 01-04 applications grid" },
  { id: "collage-numbered-grid", label: "Collage Numbered Grid", layoutSummary: "3-tile SVG-clipped interlocking collage + shaped Trust Card overlay paired with a persistent 2-col 01-04 applications grid" },
  { id: "bordered-service-grid", label: "Bordered Service Grid", layoutSummary: "Split 50/50 header + mobile horizontal rows transforming into a 2/3/4-col grid with internal-only 2px accent dividers & animated CTA" },
  { id: "checkerboard-capabilities", label: "Checkerboard Capabilities", layoutSummary: "2-col mobile diagonal checkerboard expanding to 8-col centered (4+3) desktop capability cards with inverted-corner Explore Now notch" },
  { id: "coded-capability-grid", label: "Coded Capability Grid", layoutSummary: "Split header above 2-col mobile / 4-col desktop coded capability cards with stretched full-card clickable overlay and pale-accent hover lift" },
  { id: "qualification-flow-split", label: "Qualification Flow Split", layoutSummary: "Reversible 2-col narrative & callout paired with a tinted flow panel toggling between vertical arrow sequence & 2x2 grid" },
  { id: "operations-phases", label: "4-Phase Operations Grid", layoutSummary: "Split 60/40->67/33 header above 2-col->4-col numbered phase cards with dividers and bottom-aligned deliverable footers" },
];

import { defineSection } from "@/lib/registry";
import { TRUSTED_BY_FIELDS } from "./fields";
import { TRUSTED_BY_DEFAULT_CONFIG, trustedByConfigSchema } from "./schema";
import { resolveTrustedBySpec } from "./spec";

export const trustedBySection = defineSection({
  id: "trusted-by",
  name: "Trusted By",
  category: "trusted-by",
  description: "Pure-CSS infinite partner logo marquee with hover/focus pause and reduced-motion scroll fallback.",
  variants: [
    {
      id: "infinite-marquee",
      label: "Infinite Marquee",
      layoutSummary: "Seamless -50% 4x-cloned marquee with grayscale-to-color hover and responsive 48px→80px gaps",
    },
    {
      id: "peek-video-testimonials",
      label: "Peek Video Testimonials",
      layoutSummary: "Horizontal peek scroll-snap carousel (1/2/2.5/3.5 visible cards) with portrait play controls and overflow-aware navigation",
    },
    {
      id: "credentials-banner",
      label: "Credentials Banner",
      layoutSummary: "Rounded-32px atmospheric credentials banner with 2-col mobile / flex-wrap desktop inline SVG certification seals",
    },
  ],
  fields: TRUSTED_BY_FIELDS,
  configSchema: trustedByConfigSchema,
  defaultConfig: TRUSTED_BY_DEFAULT_CONFIG,
  resolveSpec: resolveTrustedBySpec,
});

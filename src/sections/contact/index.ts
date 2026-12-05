import { defineSection } from "@/lib/registry";
import { CONTACT_FIELDS } from "./fields";
import { CONTACT_DEFAULT_CONFIG, contactConfigSchema } from "./schema";
import { resolveContactSpec } from "./spec";

export const contactSection = defineSection({
  id: "contact",
  name: "Contact",
  category: "contact",
  description: "Full-bleed scroll-choreographed contact & lead capture sections with frosted-glass forms and accessible validation.",
  variants: [
    {
      id: "video-contact",
      label: "Aperture Contact",
      layoutSummary: "Pure-CSS trapezoid SVG-mask scroll expansion to 100svh full-bleed image + left call CTA & right frosted-glass luxury contact form",
    },
    {
      id: "standalone-form",
      label: "Standalone Contact Form",
      layoutSummary: "Centered rounded-24 form card over vertically masked decorative background with 2x2 fields, interactive CAPTCHA & 1.45s Slingshot droplet CTA",
    },
    {
      id: "visit-cards",
      label: "Visit & Direct Contact",
      layoutSummary: "Centered heading, India facility map, and 1->2->3-column grid of elevated direct contact cards with corner watermarks",
    },
    {
      id: "split-pebble-form",
      label: "Split Pebble Contact",
      layoutSummary: "Split 2x2 contact form paired with wave-masked white pebble info card, interactive CAPTCHA & 1.45s Slingshot droplet CTA",
    },
    {
      id: "inquiry-process-split",
      label: "Inquiry & Process Split",
      layoutSummary: "Asymmetric 5/12 soft-gradient inquiry form with interest pills paired with 7/12 process steps card, 2x2 contact directory & SuccessModal",
    },
  ],
  fields: CONTACT_FIELDS,
  configSchema: contactConfigSchema,
  defaultConfig: CONTACT_DEFAULT_CONFIG,
  resolveSpec: resolveContactSpec,
});

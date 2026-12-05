import type { SectionField } from "@/types";

export const ABOUT_FIELDS: readonly SectionField[] = [
  { key: "badgeLabel", label: "Badge / Eyebrow Label", type: "text", required: true },
  { key: "heading", label: "Heading / Editorial Copy", type: "textarea", required: true },
  { key: "highlightPhrases", label: "Highlight Phrases (Cards Reveal)", type: "text" },
  { key: "supportingText", label: "Supporting Copy (Bento)", type: "textarea" },
  { key: "ctaText", label: "CTA Label (Bento)", type: "text" },
  { key: "ctaLink", label: "CTA Link (Bento)", type: "url" },
  { key: "bannerImage", label: "Wide Banner Image (Bento)", type: "asset" },
  { key: "portraitImage", label: "Tall Portrait Image (Bento)", type: "asset" },
  { key: "expertiseTitle", label: "Expertise Stat Title (Bento)", type: "text" },
  { key: "expertiseDescription", label: "Expertise Description (Bento)", type: "textarea" },
  { key: "expertiseBgImage", label: "Expertise Card Image (Bento)", type: "asset" },
  { key: "strengthStat", label: "Strength Stat Value (Bento)", type: "text" },
  { key: "strengthSubtitle", label: "Strength Subtitle (Bento)", type: "text" },
  { key: "strengthDescription", label: "Strength Description (Bento)", type: "textarea" },
];

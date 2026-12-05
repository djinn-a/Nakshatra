import type { PagePreset } from "@/types";

export const BLOGS_PAGE_PRESET: PagePreset = {
  id: "blogs-page",
  name: "Blogs Page",
  description: "Curved full-bleed BlogHero paired with live-synced BlogInsights directory.",
  themePresetId: "minimal-light",
  items: [
    { sectionTypeId: "hero", variantId: "blog-hero", surface: "inherit" },
    { sectionTypeId: "blogs", variantId: "blog-insights", surface: "inherit" },
  ],
};

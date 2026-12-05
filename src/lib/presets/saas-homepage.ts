import type { PagePreset } from "@/types";

/** Declarative starter recipe hydrated dynamically from the live Section Registry. */
export const SAAS_HOMEPAGE_PRESET: PagePreset = {
  id: "saas-homepage",
  name: "SaaS Homepage Starter",
  description: "Pre-composed 3-section editorial starter page built from your custom sections.",
  themePresetId: "minimal-light",
  items: [
    { sectionTypeId: "hero", variantId: "arch-portal", surface: "inherit" },
    { sectionTypeId: "projects", variantId: "lifestyle-stack", surface: "inherit" },
    { sectionTypeId: "faq", variantId: "botanical-editorial", surface: "inherit" },
  ],
};

export const PAGE_PRESETS: PagePreset[] = [SAAS_HOMEPAGE_PRESET];

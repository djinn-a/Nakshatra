// Single responsibility: 7-section r-PP Granule product page preset definition.
import type { PagePreset } from "@/types";
import { RPP_BOTTOM_SECTION_ITEMS } from "./rpp-sections-bottom";
import { RPP_MID_SECTION_ITEMS } from "./rpp-sections-mid";
import { RPP_TOP_SECTION_ITEMS } from "./rpp-sections-top";

export const RPP_GRANULE_PRESET: PagePreset = {
  id: "rpp-granule-product",
  name: "r-PP Granule Product Page",
  description:
    "Complete 7-section r-PP Granule product page blueprint mapped across Hero, About, Technical Specs, Why Choose Us, CTA, Applications, and FAQ.",
  themePresetId: "minimal-light",
  items: [
    ...RPP_TOP_SECTION_ITEMS,
    ...RPP_MID_SECTION_ITEMS,
    ...RPP_BOTTOM_SECTION_ITEMS,
  ],
};

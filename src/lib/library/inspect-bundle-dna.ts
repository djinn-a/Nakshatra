// Single responsibility: O(1) client-safe lookup of precomputed Bundle DNA metrics (zero heavy source imports).

import type { SectionCategory } from "@/types";
import { getSectionDnaMeta } from "@/sections/section-dna-meta";
import type { BundleDna } from "./catalog-types";

export function inspectBundleDna(category: SectionCategory, variantId: string): BundleDna {
  return getSectionDnaMeta(category, variantId);
}

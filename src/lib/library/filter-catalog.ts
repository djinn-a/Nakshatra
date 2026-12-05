// Single responsibility: Pure search, category, and capability filtering for LibraryVariantItem catalogs.

import type { SectionCategory } from "@/types";
import type { LibraryCapability, LibraryVariantItem } from "./catalog-types";

export interface FilterCriteria {
  readonly query: string;
  readonly category: SectionCategory | "all";
  readonly capability: LibraryCapability | "all";
}

export function filterLibraryCatalog(
  items: readonly LibraryVariantItem[],
  criteria: FilterCriteria,
): readonly LibraryVariantItem[] {
  const q = criteria.query.trim().toLowerCase();
  return items.filter((item) => {
    if (criteria.category !== "all" && item.category !== criteria.category) return false;
    if (criteria.capability !== "all" && !item.capabilities.includes(criteria.capability)) return false;
    if (!q) return true;
    const haystack = `${item.categoryName} ${item.category} ${item.label} ${item.variantId} ${item.layoutSummary} ${item.description}`.toLowerCase();
    return haystack.includes(q);
  });
}

export function countByCapability(
  items: readonly LibraryVariantItem[],
  capability: LibraryCapability,
): number {
  let count = 0;
  for (const item of items) {
    if (item.capabilities.includes(capability)) count++;
  }
  return count;
}

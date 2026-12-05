// Single responsibility: Converts Assemble Tray items into PageSectionInstance[] using sectionRegistry defaults.

import type { PageSectionInstance } from "@/types";
import { sectionRegistry } from "@/sections";
import type { TrayItem } from "./catalog-types";

export function trayItemsToSections(items: readonly TrayItem[], orderOffset = 0): PageSectionInstance[] {
  return items.map((item, idx) => {
    const def = sectionRegistry.get(item.category);
    return {
      instanceId: crypto.randomUUID(),
      sectionTypeId: item.category,
      variantId: item.variantId,
      order: orderOffset + idx,
      surface: item.surface,
      config: (def?.defaultConfig as Record<string, unknown>) ?? {},
      referenceUrl: null,
      referenceHash: null,
    };
  });
}

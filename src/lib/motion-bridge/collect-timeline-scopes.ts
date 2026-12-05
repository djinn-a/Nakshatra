// Single responsibility: Collects unique CSS timeline-scope names declared by active page section variants.

import type { PageSectionInstance } from "@/types";
import { sectionRegistry } from "@/sections";

export function collectTimelineScopes(sections: readonly PageSectionInstance[]): string | undefined {
  const scopes = new Set<string>();
  for (const sec of sections) {
    const def = sectionRegistry.get(sec.sectionTypeId);
    const variant = def?.variants.find((v) => v.id === sec.variantId) ?? def?.variants[0];
    for (const scope of variant?.motionBridge?.timelineScopes ?? []) {
      scopes.add(scope);
    }
  }
  return scopes.size > 0 ? Array.from(scopes).join(", ") : undefined;
}

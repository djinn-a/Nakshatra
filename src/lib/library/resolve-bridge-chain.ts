// Single responsibility: Resolves ordered compatible Motion Bridge chains (emits -> consumes) across the catalog.

import type { PageSectionInstance, SurfaceVariant } from "@/types";
import { getLibraryCatalog } from "./build-catalog";
import type { LibraryVariantItem } from "./catalog-types";

function findEmitter(items: readonly LibraryVariantItem[], role: string, seen: Set<string>) {
  return items.find((i) => !seen.has(i.key) && i.motionBridge?.emits?.includes(role as never));
}

function findConsumer(items: readonly LibraryVariantItem[], role: string, seen: Set<string>) {
  return items.find((i) => !seen.has(i.key) && i.motionBridge?.consumes?.includes(role as never));
}

export function resolveMotionBridgeChain(target: LibraryVariantItem): readonly LibraryVariantItem[] {
  if (!target.motionBridge?.emits?.length && !target.motionBridge?.consumes?.length) return [target];
  const all = getLibraryCatalog();
  const seen = new Set<string>([target.key]);
  const upstream: LibraryVariantItem[] = [];
  let cursor: LibraryVariantItem | undefined = target;
  while (cursor?.motionBridge?.consumes?.length) {
    const prev = findEmitter(all, cursor.motionBridge.consumes[0], seen);
    if (!prev) break;
    seen.add(prev.key);
    upstream.unshift(prev);
    cursor = prev;
  }
  const downstream: LibraryVariantItem[] = [];
  cursor = target;
  while (cursor?.motionBridge?.emits?.length) {
    const next = findConsumer(all, cursor.motionBridge.emits[0], seen);
    if (!next) break;
    seen.add(next.key);
    downstream.push(next);
    cursor = next;
  }
  return [...upstream, target, ...downstream];
}

export function chainToPreviewSections(
  chain: readonly LibraryVariantItem[],
  surface: SurfaceVariant = "inherit",
): PageSectionInstance[] {
  return chain.map((item, order) => ({
    instanceId: `chain-${item.category}-${item.variantId}-${order}`,
    sectionTypeId: item.category, variantId: item.variantId, order, surface,
    config: item.def.defaultConfig as Record<string, unknown>,
    referenceUrl: null, referenceHash: null,
  }));
}

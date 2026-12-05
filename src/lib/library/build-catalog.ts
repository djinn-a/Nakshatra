// Single responsibility: Memoized O(1)-indexed catalog builder from sectionRegistry (zero heavy source imports).

import type { SectionCategory, SectionDefinition, SectionVariantMeta } from "@/types";
import { sectionRegistry } from "@/sections";
import type { LibraryCapability, LibraryVariantItem } from "./catalog-types";

const SCROLL_RE = /scroll|svh|timeline|curtain|film|stepped|reveal|scan-line|orbital|aperture|manifesto/i;
const INTERACTIVE_RE = /accordion|tab|pill|mega|form|cta|slingshot|hover|carousel|faq|dropdown/i;
const MEDIA_RE = /video|image|photo|gallery|card|film|portrait|backdrop|triptych/i;

function inferCapabilities(def: SectionDefinition<unknown>, v: SectionVariantMeta): LibraryCapability[] {
  const text = `${def.description} ${v.label} ${v.layoutSummary}`;
  const caps: LibraryCapability[] = [];
  if (v.motionBridge?.emits?.length || v.motionBridge?.consumes?.length) caps.push("motion-bridge");
  if (SCROLL_RE.test(text)) caps.push("scroll-driven");
  if (INTERACTIVE_RE.test(text)) caps.push("interactive");
  if (MEDIA_RE.test(text)) caps.push("media-rich");
  return caps;
}

let cachedItems: readonly LibraryVariantItem[] | null = null;
let cachedMap: ReadonlyMap<string, LibraryVariantItem> | null = null;

function ensureCache() {
  if (cachedItems && cachedMap) return { items: cachedItems, map: cachedMap };
  const items: LibraryVariantItem[] = [];
  const map = new Map<string, LibraryVariantItem>();
  for (const def of sectionRegistry.list()) {
    for (const v of def.variants) {
      const key = `${def.id}:${v.id}`;
      const item: LibraryVariantItem = {
        key, category: def.id, categoryName: def.name, variantId: v.id,
        label: v.label, layoutSummary: v.layoutSummary, description: def.description,
        motionBridge: v.motionBridge, capabilities: inferCapabilities(def, v), def,
      };
      items.push(item);
      map.set(key, item);
    }
  }
  cachedItems = items;
  cachedMap = map;
  return { items, map };
}

export function getLibraryCatalog(): readonly LibraryVariantItem[] { return ensureCache().items; }

export function getLibraryVariant(category: SectionCategory, variantId: string): LibraryVariantItem | undefined {
  return ensureCache().map.get(`${category}:${variantId}`);
}

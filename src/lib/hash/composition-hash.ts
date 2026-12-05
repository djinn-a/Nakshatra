import type { PageSectionInstance, ThemePresetId } from "@/types";

/** Stable canonical stringify (sorted keys) so client & server hashes match. */
function canonicalStringify(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalStringify).join(",")}]`;
  const entries = Object.entries(value as Record<string, unknown>)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${JSON.stringify(k)}:${canonicalStringify(v)}`);
  return `{${entries.join(",")}}`;
}

/** Deterministic 64-bit hex hash (zero Node-only crypto deps; works in browser & Edge). */
function fnvHashHex(input: string): string {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${(h2 >>> 0).toString(16).padStart(8, "0")}${(h1 >>> 0).toString(16).padStart(8, "0")}`;
}

export function computeSectionHash(
  s: Pick<PageSectionInstance, "sectionTypeId" | "variantId" | "surface" | "config">,
  themePresetId: ThemePresetId,
): string {
  const { sectionTypeId, variantId, surface, config } = s;
  return fnvHashHex(canonicalStringify({ themePresetId, sectionTypeId, variantId, surface, config }));
}

export function computeCompositionHash(
  themePresetId: ThemePresetId,
  sections: PageSectionInstance[],
): string {
  const ordered = [...sections]
    .sort((a, b) => a.order - b.order)
    .map((s) => ({
      sectionTypeId: s.sectionTypeId,
      variantId: s.variantId,
      surface: s.surface,
      config: s.config,
    }));
  return fnvHashHex(canonicalStringify({ themePresetId, sections: ordered }));
}

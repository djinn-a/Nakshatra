/** Normalize whitespace for deterministic cross-layer text matching. */
export function normalizeTextKey(raw: string): string {
  return raw.replace(/\s+/g, " ").trim();
}

/** Fast deterministic FNV-1a 32-bit hash encoded in base36. */
export function fnv1aHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

export function buildSlotId(defaultText: string, occurrence: number): string {
  return `slot_${fnv1aHash(normalizeTextKey(defaultText))}_${occurrence}`;
}

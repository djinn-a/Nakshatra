import { readOverrideBuckets, TEXT_OVERRIDES_KEY } from "./override-store";

export function resetVariantTextOverrides(
  config: Record<string, unknown>,
  variantId: string,
  defaults?: Record<string, unknown>,
  slotId?: string,
  configKey?: string,
): Record<string, unknown> {
  const buckets = { ...readOverrideBuckets(config) };
  const next: Record<string, unknown> = { ...config };
  if (slotId) {
    const cur = { ...(buckets[variantId] ?? {}) };
    delete cur[slotId];
    if (Object.keys(cur).length === 0) delete buckets[variantId];
    else buckets[variantId] = cur;
    if (configKey && defaults && configKey in defaults) next[configKey] = defaults[configKey];
  } else {
    delete buckets[variantId];
    if (defaults) {
      for (const [k, v] of Object.entries(defaults)) if (typeof v === "string") next[k] = v;
    }
  }
  if (Object.keys(buckets).length === 0) delete next[TEXT_OVERRIDES_KEY];
  else next[TEXT_OVERRIDES_KEY] = buckets;
  return next;
}

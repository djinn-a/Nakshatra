import type { TextOverrideMap, VariantTextOverrides } from "@/types";

export const TEXT_OVERRIDES_KEY = "__textOverridesByVariant";

export function readOverrideBuckets(config: Record<string, unknown>): VariantTextOverrides {
  const raw = config[TEXT_OVERRIDES_KEY];
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  return raw as VariantTextOverrides;
}

export function getVariantTextOverrides(config: Record<string, unknown>, variantId: string): TextOverrideMap {
  const bucket = readOverrideBuckets(config)[variantId];
  return bucket && typeof bucket === "object" ? bucket : {};
}

export function setVariantTextOverride(
  config: Record<string, unknown>,
  variantId: string,
  slotId: string,
  value: string,
  defaultText: string,
  configKey?: string,
): Record<string, unknown> {
  const buckets = { ...readOverrideBuckets(config) };
  const current = { ...(buckets[variantId] ?? {}) };
  if (value === defaultText) delete current[slotId];
  else current[slotId] = value;

  if (Object.keys(current).length === 0) delete buckets[variantId];
  else buckets[variantId] = current;

  const next: Record<string, unknown> = { ...config };
  if (configKey) next[configKey] = value;
  if (Object.keys(buckets).length === 0) delete next[TEXT_OVERRIDES_KEY];
  else next[TEXT_OVERRIDES_KEY] = buckets;
  return next;
}

export function stripInternalTextMeta(config: Record<string, unknown>): Record<string, unknown> {
  const copy = { ...config };
  delete copy[TEXT_OVERRIDES_KEY];
  return copy;
}

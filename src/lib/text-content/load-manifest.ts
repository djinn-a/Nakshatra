import type { VariantTextManifest } from "@/types";

const cache = new Map<string, VariantTextManifest | null>();
const inflight = new Map<string, Promise<VariantTextManifest | null>>();

export function getCachedVariantTextManifest(category: string, variantId: string): VariantTextManifest | null | undefined {
  return cache.get(`${category}:${variantId}`);
}

export async function loadVariantTextManifest(category: string, variantId: string): Promise<VariantTextManifest | null> {
  const key = `${category}:${variantId}`;
  if (cache.has(key)) return cache.get(key) ?? null;
  const pending = inflight.get(key);
  if (pending) return pending;

  const promise = fetch(`/text-manifests/${category}/${variantId}.json`)
    .then((res) => (res.ok ? (res.json() as Promise<VariantTextManifest>) : null))
    .catch(() => null)
    .then((data) => {
      cache.set(key, data);
      inflight.delete(key);
      return data;
    });

  inflight.set(key, promise);
  return promise;
}

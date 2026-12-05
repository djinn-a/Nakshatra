import {
  LOCAL_IMAGE_ASSET_PREFIX,
  PLACEHOLDER_ASSET_PREFIX,
  type AssetResolver,
  type ResolvedAsset,
} from "@/types";

const UPLOADED_ASSET_PREFIX = "/api/assets/";
const FALLBACK_PLACEHOLDER = `${PLACEHOLDER_ASSET_PREFIX}missing.svg`;

/**
 * Phase 1 Asset Resolver (zero external URLs, 100% CORS-safe):
 * - Self-hosted `/assets/placeholders/*.svg` -> status "placeholder"
 * - Local stock `/assets/images/*.webp` or uploaded `/api/assets/...` -> status "ok"
 * - External http(s) or invalid refs -> fallback SVG with status "missing"
 */
export function createPhase1AssetResolver(): AssetResolver {
  return {
    resolve(assetRef: string | null | undefined): ResolvedAsset {
      if (!assetRef || assetRef.startsWith("http://") || assetRef.startsWith("https://")) {
        return { url: FALLBACK_PLACEHOLDER, status: "missing" };
      }
      if (assetRef.startsWith(PLACEHOLDER_ASSET_PREFIX)) {
        return { url: assetRef, status: "placeholder" };
      }
      if (
        (assetRef.startsWith(LOCAL_IMAGE_ASSET_PREFIX) || assetRef.startsWith(UPLOADED_ASSET_PREFIX)) &&
        !assetRef.includes("..")
      ) {
        return { url: assetRef, status: "ok" };
      }
      return { url: FALLBACK_PLACEHOLDER, status: "missing" };
    },
  };
}

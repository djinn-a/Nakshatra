import type { AssetStatus } from "./integrity";

/** Direct upload MIME allowlist (SVG excluded from user uploads to prevent XSS). */
export type AllowedAssetMime = "image/png" | "image/jpeg" | "image/webp";

export type AllowedAssetExt = "png" | "jpg" | "webp";

export const ASSET_MAX_BYTES = 2 * 1024 * 1024; // 2 MB

export const PLACEHOLDER_ASSET_PREFIX = "/assets/placeholders/";

export const LOCAL_IMAGE_ASSET_PREFIX = "/assets/images/";

export interface UploadedAsset {
  assetId: string;
  ownerId: string;
  pageId: string;
  storagePath: string;
  url: string;
  mimeType: AllowedAssetMime;
  byteLength: number;
  uploadedAt: string;
}

export interface AssetUploadInput {
  ownerId: string;
  pageId: string;
  assetId: string;
  mimeType: AllowedAssetMime;
  buffer: Uint8Array;
}

export interface ResolvedAsset {
  url: string;
  status: AssetStatus;
}

/** Resolves self-hosted placeholder SVGs & uploaded assets (zero external URLs in Phase 1). */
export interface AssetResolver {
  resolve(assetRef: string | null | undefined): ResolvedAsset;
}

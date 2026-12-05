export { getCachedVariantTextManifest, loadVariantTextManifest } from "./load-manifest";
export { getVariantTextOverrides, setVariantTextOverride, stripInternalTextMeta, TEXT_OVERRIDES_KEY } from "./override-store";
export { resetVariantTextOverrides } from "./reset-overrides";
export { buildSlotId, fnv1aHash, normalizeTextKey } from "./slot-hash";

// Single responsibility: Barrel exports for Layer-1 pure Library domain utilities.

export type { BundleDna, LibraryCapability, LibraryDensity, LibraryFilters, LibraryVariantItem, TrayItem } from "./catalog-types";
export { getLibraryCatalog, getLibraryVariant } from "./build-catalog";
export { countByCapability, filterLibraryCatalog, type FilterCriteria } from "./filter-catalog";
export { chainToPreviewSections, resolveMotionBridgeChain } from "./resolve-bridge-chain";
export { inspectBundleDna } from "./inspect-bundle-dna";
export { trayItemsToSections } from "./tray-to-sections";

// Single responsibility: Pure domain types for the Interactive Section Library & Assemble Tray.

import type { SectionCategory, SectionDefinition, SectionMotionBridgeMeta, SurfaceVariant, ThemePresetId } from "@/types";

export type LibraryCapability = "scroll-driven" | "motion-bridge" | "interactive" | "media-rich";

export type LibraryDensity = "comfortable" | "compact";

export interface LibraryVariantItem {
  readonly key: string;
  readonly category: SectionCategory;
  readonly categoryName: string;
  readonly variantId: string;
  readonly label: string;
  readonly layoutSummary: string;
  readonly description: string;
  readonly motionBridge?: SectionMotionBridgeMeta;
  readonly capabilities: readonly LibraryCapability[];
  readonly def: SectionDefinition<unknown>;
}

export interface TrayItem {
  readonly id: string;
  readonly category: SectionCategory;
  readonly variantId: string;
  readonly label: string;
  readonly categoryName: string;
  readonly surface: SurfaceVariant;
}

export interface LibraryFilters {
  readonly query: string;
  readonly category: SectionCategory | "all";
  readonly capability: LibraryCapability | "all";
  readonly themePresetId: ThemePresetId;
  readonly density: LibraryDensity;
}

export interface BundleDna {
  readonly fileCount: number;
  readonly cssModuleCount: number;
  readonly hookCount: number;
  readonly totalLines: number;
  readonly fonts: readonly string[];
  readonly isPureCssScroll: boolean;
}

import type { SectionCategory } from "./section";
import type { SurfaceVariant, ThemePresetId } from "./theme";

export interface PageSectionInstance {
  instanceId: string;
  sectionTypeId: SectionCategory;
  variantId: string;
  order: number;
  surface: SurfaceVariant;
  config: Record<string, unknown>;
  referenceUrl: string | null;
  referenceHash: string | null;
}

export interface Page {
  id: string;
  ownerId: string;
  projectId: string | null;
  name: string;
  description: string;
  themePresetId: ThemePresetId;
  viewportWidth: number;
  compositionHash: string;
  version: number;
  sections: PageSectionInstance[];
  fullPageReferenceUrl: string | null;
  fullPageReferenceHash: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PagePresetItem {
  sectionTypeId: SectionCategory;
  variantId: string;
  surface?: SurfaceVariant;
  configOverrides?: Record<string, unknown>;
}

export interface PagePreset {
  id: string;
  name: string;
  description: string;
  themePresetId: ThemePresetId;
  items: PagePresetItem[];
}

import type { SectionCategory } from "./section";
import type { SectionSpec } from "./section-spec";
import type { SurfaceTokens, SurfaceVariant, ThemePresetId } from "./theme";

export const HANDOFF_SCHEMA_VERSION = "2.0" as const;

export interface MissingInfoItem {
  scope: "page" | "section";
  instanceId: string | null;
  fieldPath: string;
  reason: string;
  actionRequired: string;
}

export interface SectionHandoffItem {
  instanceId: string;
  sectionTypeId: SectionCategory;
  variantId: string;
  order: number;
  surface: SurfaceVariant;
  resolvedTokens: SurfaceTokens;
  sourceCode: string;
  spec: SectionSpec | null;
  config: Record<string, unknown>;
}

export interface HandoffCodeBundle {
  themeCss: string;
  pageTsx: string;
}

export interface HandoffThemeSummary {
  presetId: ThemePresetId;
  name: string;
  radius: string;
  fontDisplay: string;
  fontBody: string;
  defaultTokens: SurfaceTokens;
}

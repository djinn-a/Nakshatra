import type { AuthorityField } from "./authority";
import type { AssetStatus } from "./integrity";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "./theme";

export interface SectionMediaSpec {
  aspectRatio: AuthorityField<string | null>;
  placement: AuthorityField<string | null>;
  assetStatus: AssetStatus;
}

/** Full H1-compliant visual specification derived dynamically from code/tokens (PRD F5). */
export interface SectionSpec {
  layout: AuthorityField<string>;
  containerWidth: AuthorityField<string>;
  heightPolicy: AuthorityField<string>;
  alignment: AuthorityField<string>;
  spacing: AuthorityField<string>;
  typography: AuthorityField<string>;
  colors: AuthorityField<Partial<SurfaceTokens>>;
  borders: AuthorityField<string>;
  effects: AuthorityField<string | null>;
  media: SectionMediaSpec | null;
  elementHierarchy: AuthorityField<readonly string[]>;
  responsiveRules: AuthorityField<string>;
}

export interface SpecResolveContext<TConfig = Record<string, unknown>> {
  variantId: string;
  config: TConfig;
  theme: ThemePreset;
  surface: SurfaceVariant;
  resolvedTokens: SurfaceTokens;
}

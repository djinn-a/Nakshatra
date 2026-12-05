export const PORTABLE_SECTION_TYPES_SNIPPET = [
  'export type ThemePresetId = "minimal-light" | "midnight-dark";',
  'export type SurfaceVariant = "inherit" | "light" | "dark" | "accent";',
  'export type MotionBridgeRole = "card" | "icon" | "media" | "curtain";',
  "export interface SurfaceTokens { bg: string; fg: string; mutedFg: string; cardBg: string; border: string; accentBg: string; accentFg: string; }",
  'export interface ThemePreset { id: ThemePresetId; name: string; description: string; defaultSurface: Exclude<SurfaceVariant, "inherit">; radius: string; fontDisplay: string; fontBody: string; surfaces: Record<Exclude<SurfaceVariant, "inherit">, SurfaceTokens>; }',
  "export interface SectionRendererProps<TConfig = Record<string, unknown>> {",
  "  variantId: string;",
  "  config: TConfig;",
  "  theme: ThemePreset;",
  "  surface: SurfaceVariant;",
  "  resolvedTokens: SurfaceTokens;",
  "}",
].join("\n");

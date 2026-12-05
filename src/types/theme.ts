/** Light & Dark Theme Presets & Per-Section Semantic Surfaces. */
export type ThemePresetId = "minimal-light" | "midnight-dark";

export type SurfaceVariant = "inherit" | "light" | "dark" | "accent";

export interface SurfaceTokens {
  bg: string;
  fg: string;
  mutedFg: string;
  cardBg: string;
  border: string;
  accentBg: string;
  accentFg: string;
}

export interface ThemePreset {
  id: ThemePresetId;
  name: string;
  description: string;
  defaultSurface: Exclude<SurfaceVariant, "inherit">;
  radius: string;
  fontDisplay: string;
  fontBody: string;
  surfaces: Record<Exclude<SurfaceVariant, "inherit">, SurfaceTokens>;
}

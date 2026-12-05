import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset, ThemePresetId } from "@/types";
import { MIDNIGHT_DARK_PRESET } from "./midnight-dark";
import { MINIMAL_LIGHT_PRESET } from "./minimal-light";

export const THEME_PRESETS: Record<ThemePresetId, ThemePreset> = {
  "minimal-light": MINIMAL_LIGHT_PRESET,
  "midnight-dark": MIDNIGHT_DARK_PRESET,
};

export function resolveSurfaceTokens(
  presetId: ThemePresetId,
  surface: SurfaceVariant = "inherit",
): { preset: ThemePreset; tokens: SurfaceTokens } {
  const preset = Object.hasOwn(THEME_PRESETS, presetId) ? THEME_PRESETS[presetId] : MINIMAL_LIGHT_PRESET;
  const resolvedKey = surface === "inherit" ? preset.defaultSurface : surface;
  const tokens = Object.hasOwn(preset.surfaces, resolvedKey)
    ? preset.surfaces[resolvedKey]
    : preset.surfaces[preset.defaultSurface];
  return { preset, tokens };
}

export function surfaceToCssVars(
  presetId: ThemePresetId,
  surface: SurfaceVariant = "inherit",
): CSSProperties {
  const { preset, tokens } = resolveSurfaceTokens(presetId, surface);
  return {
    "--ns-bg": tokens.bg,
    "--ns-fg": tokens.fg,
    "--ns-muted": tokens.mutedFg,
    "--ns-card": tokens.cardBg,
    "--ns-border": tokens.border,
    "--ns-accent": tokens.accentBg,
    "--ns-accent-fg": tokens.accentFg,
    "--ns-radius": preset.radius,
    "--ns-font-display": preset.fontDisplay,
    "--ns-font-body": preset.fontBody,
  } as CSSProperties;
}

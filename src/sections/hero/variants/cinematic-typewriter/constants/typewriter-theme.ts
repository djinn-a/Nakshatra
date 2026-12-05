// Single responsibility: Light/Dark/Accent theme CSS variable resolver for Cinematic Typewriter Hero.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

export function resolveTypewriterThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  tokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  const isAccent = surface === "accent";

  return {
    "--ct-bg": isDark ? "#0a0b09" : "#141612",
    "--ct-top-scrim": isDark
      ? "linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.18) 55%, transparent 100%)"
      : "linear-gradient(180deg, rgba(16,18,14,0.48) 0%, rgba(16,18,14,0.14) 55%, transparent 100%)",
    "--ct-bottom-scrim": isDark
      ? "linear-gradient(0deg, rgba(0,0,0,0.84) 0%, rgba(0,0,0,0.38) 46%, transparent 100%)"
      : "linear-gradient(0deg, rgba(14,15,11,0.74) 0%, rgba(18,19,14,0.28) 46%, transparent 100%)",
    "--ct-line1": "#ffffff",
    "--ct-line2": isAccent ? tokens.accentFg : isDark ? "#e5c778" : "#d7b45b",
  } as CSSProperties;
}

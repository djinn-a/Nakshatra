// Single responsibility: Resolve Light/Dark adaptive CSS tokens for Curtain Valuation.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

type VarMap = CSSProperties & Record<`--${string}`, string>;

export function resolveCurtainThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  tokens: SurfaceTokens,
): VarMap {
  const isDark =
    surface === "dark" || (surface === "inherit" && theme.id === "midnight-dark");

  if (isDark) {
    return {
      "--cv-shell-bg": tokens.bg || "#0b0e11",
      "--cv-scrim": "linear-gradient(270deg, rgba(4,8,12,0.72) 0%, rgba(4,8,12,0.34) 55%, rgba(4,8,12,0.12) 100%)",
      "--cv-card-bg": "rgba(10, 15, 19, 0.56)",
      "--cv-card-bg-lg": "rgba(12, 18, 22, 0.50)",
      "--cv-card-outline": "rgba(255, 255, 255, 0.20)",
      "--cv-card-shadow": "0 28px 72px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
      "--cv-eyebrow-bg": "rgba(255, 255, 255, 0.10)",
      "--cv-eyebrow-border": "rgba(216, 196, 154, 0.35)",
      "--cv-eyebrow-fg": "#e8dcc2",
      "--cv-cta-base": "#0b1913",
      "--cv-cta-face": "#1f5a41",
      "--cv-cta-fg": "#f5f2ea",
      "--cv-divider": "rgba(222, 215, 202, 0.28)",
    };
  }

  return {
    "--cv-shell-bg": tokens.bg || "#f5f2ea",
    "--cv-scrim": "linear-gradient(270deg, rgba(0,0,0,0.46) 0%, rgba(0,0,0,0.16) 55%, rgba(0,0,0,0.05) 100%)",
    "--cv-card-bg": "rgba(0, 0, 0, 0.20)",
    "--cv-card-bg-lg": "rgba(255, 255, 255, 0.14)",
    "--cv-card-outline": "rgba(255, 255, 255, 0.28)",
    "--cv-card-shadow": "0 24px 64px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.24)",
    "--cv-eyebrow-bg": "rgba(255, 255, 255, 0.14)",
    "--cv-eyebrow-border": "rgba(255, 255, 255, 0.28)",
    "--cv-eyebrow-fg": "#ffffff",
    "--cv-cta-base": "#24251f",
    "--cv-cta-face": "#1d4734",
    "--cv-cta-fg": "#f5f2ea",
    "--cv-divider": "rgba(222, 215, 202, 0.55)",
  };
}

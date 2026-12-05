import type { CSSProperties } from "react";
import type { SurfaceTokens, ThemePreset } from "@/types";

export function buildMorphVars(
  theme: ThemePreset,
  tokens: SurfaceTokens,
  p: number,
  morph: boolean,
): CSSProperties {
  return {
    "--ns-bg": tokens.bg, "--ns-card": tokens.cardBg, "--ns-fg": tokens.fg,
    "--ns-muted": tokens.mutedFg, "--ns-border": tokens.border,
    "--ns-accent": tokens.accentBg, "--ns-accent-fg": tokens.accentFg,
    "--ns-font-body": theme.fontBody, "--ns-font-display": theme.fontDisplay,
    "--sm-width": morph ? `${Math.round(1400 - 280 * p)}px` : "calc(100% - 32px)",
    "--sm-radius": morph ? `${p > 0.85 ? 999 : Math.round(40 + 16 * p)}px` : "999px",
    "--sm-pad-y": morph ? `${Math.round(14 - 4 * p)}px` : "10px",
    "--sm-pad-x": morph ? `${Math.round(32 - 8 * p)}px` : "20px",
    "--sm-bg-pct": `${Math.round(74 + 18 * p)}%`, "--sm-border-pct": `${Math.round(55 + 45 * p)}%`,
    "--sm-shadow-a": (0.04 + 0.1 * p).toFixed(2), "--sm-blur": p > 0.02 || !morph ? "12px" : "4px",
    "--sm-right-grow": morph ? (1 - p).toFixed(2) : "0", "--sm-right-gap": morph ? `${Math.round(36 * p)}px` : "32px",
  } as CSSProperties;
}

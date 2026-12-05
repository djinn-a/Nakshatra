// Single responsibility: Theme-adaptive Light/Dark/Accent CSS variable resolver for Curved Split Hero.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveCurvedThemeVars(theme: ThemePreset, surface?: SurfaceVariant): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const tokens = theme.surfaces[key] ?? theme.surfaces[theme.defaultSurface];
  const isLight = key === "light";

  return {
    "--cs-bg-start": tokens.bg,
    "--cs-bg-end": tokens.cardBg,
    "--cs-fg": tokens.fg,
    "--cs-muted": tokens.mutedFg,
    "--cs-border": tokens.border,
    "--cs-cta-bg": isLight ? tokens.fg : tokens.accentBg,
    "--cs-cta-fg": isLight ? tokens.bg : tokens.accentFg,
    "--cs-cta-icon-bg": isLight ? tokens.accentBg : tokens.bg,
    "--cs-cta-icon-fg": isLight ? tokens.accentFg : tokens.fg,
    "--cs-droplet": isLight ? tokens.accentBg : tokens.bg,
  } as CSSProperties;
}

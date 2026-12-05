// Single responsibility: Theme-adaptive Light/Dark CSS variables for Category Wave Hero.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveWaveThemeVars(theme: ThemePreset, surface?: SurfaceVariant): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const t = theme.surfaces[key] ?? theme.surfaces[theme.defaultSurface];
  const isLight = key === "light";

  return {
    "--cw-bg": t.bg,
    "--cw-fg": t.fg,
    "--cw-muted": t.mutedFg,
    "--cw-card-bg": t.cardBg,
    "--cw-border": t.border,
    "--cw-accent": t.accentBg,
    "--cw-accent-fg": t.accentFg,
    "--cw-cta-bg": isLight ? t.accentBg : t.accentBg,
    "--cw-cta-fg": t.accentFg,
    "--cw-droplet": isLight ? "#ffffff" : t.bg,
    "--cw-ring": t.bg,
    "--cw-shadow": isLight ? "0px 4px 4px 0px rgba(0, 0, 0, 0.12)" : "0px 8px 24px 0px rgba(0, 0, 0, 0.45)",
  } as CSSProperties;
}

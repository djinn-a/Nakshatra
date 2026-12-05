// Single responsibility: Theme-adaptive Light/Dark CSS variable resolver for Get Started Banner CTA.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveCtaThemeVars(theme: ThemePreset, surface?: SurfaceVariant): CSSProperties {
  const key = !surface || surface === "inherit" ? theme.defaultSurface : surface;
  const t = theme.surfaces[key] ?? theme.surfaces[theme.defaultSurface];
  const isLight = key === "light";

  return {
    "--gs-outer-bg": t.bg,
    "--gs-banner-bg": isLight ? t.accentBg : t.cardBg,
    "--gs-banner-overlay": isLight
      ? `linear-gradient(135deg, color-mix(in srgb, ${t.accentBg} 88%, #011d46 12%) 0%, color-mix(in srgb, ${t.accentBg} 72%, #000000 28%) 100%)`
      : `linear-gradient(135deg, color-mix(in srgb, ${t.cardBg} 82%, ${t.accentBg} 18%) 0%, color-mix(in srgb, ${t.bg} 86%, ${t.accentBg} 14%) 100%)`,
    "--gs-banner-fg": "#ffffff",
    "--gs-glass-bg": isLight ? "rgba(255, 255, 255, 0.95)" : "rgba(18, 22, 34, 0.92)",
    "--gs-glass-border": isLight ? "rgba(255, 255, 255, 0.65)" : "rgba(255, 255, 255, 0.16)",
    "--gs-glass-fg": isLight ? "#011D46" : "#F8FAFC",
    "--gs-accent": t.accentBg,
    "--gs-cta-bg": "#ffffff",
    "--gs-cta-fg": isLight ? t.accentBg : "#0B1120",
    "--gs-droplet": isLight ? t.accentBg : "#0B1120",
  } as CSSProperties;
}

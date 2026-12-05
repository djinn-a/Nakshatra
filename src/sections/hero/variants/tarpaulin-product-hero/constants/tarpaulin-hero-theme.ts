// Single responsibility: Theme-adaptive CSS custom properties with deep-navy contrast guard for TarpaulinProductHero.
import type { CSSProperties } from "react";
import type { SurfaceTokens, SurfaceVariant, ThemePreset } from "@/types";

const FALLBACK_ACCENT = "#004aad";
const FALLBACK_NAVY = "#001b48";

function pickContrastAccent(hex: string): string {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return FALLBACK_ACCENT;
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  const r = Number.parseInt(h.slice(0, 2), 16);
  const g = Number.parseInt(h.slice(2, 4), 16);
  const b = Number.parseInt(h.slice(4, 6), 16);
  const luma = 0.299 * r + 0.587 * g + 0.114 * b;
  const sat = Math.max(r, g, b) - Math.min(r, g, b);
  return luma > 165 || (sat < 24 && luma > 75) ? FALLBACK_ACCENT : hex;
}

export function resolveTarpaulinHeroThemeVars(
  theme: ThemePreset,
  surface: SurfaceVariant,
  resolvedTokens: SurfaceTokens,
): CSSProperties {
  const isDark = surface === "dark" || (surface === "inherit" && theme.defaultSurface === "dark");
  const accent = pickContrastAccent(theme.surfaces.accent.accentBg);
  const darkBase = accent === FALLBACK_ACCENT ? FALLBACK_NAVY : theme.surfaces.dark.bg;

  return {
    "--tph-shell-bg": isDark ? resolvedTokens.bg : "#ffffff",
    "--tph-heading-mobile": isDark ? resolvedTokens.fg : "#011d46",
    "--tph-body-mobile": isDark ? resolvedTokens.mutedFg : "#5e676d",
    "--tph-crumb-mobile": isDark ? resolvedTokens.fg : "#011d46",
    "--tph-crumb-current-mobile": isDark ? `color-mix(in srgb, ${accent} 40%, #7cd1ff 60%)` : accent,
    "--tph-crumb-sep-mobile": isDark ? resolvedTokens.mutedFg : "#011d46",
    "--tph-slope-top": `color-mix(in srgb, ${accent} 78%, ${darkBase} 22%)`,
    "--tph-slope-mid": `color-mix(in srgb, ${darkBase} 58%, ${accent} 42%)`,
    "--tph-slope-bottom": `color-mix(in srgb, ${darkBase} 86%, ${accent} 14%)`,
    "--tph-desktop-fg": "#ffffff",
    "--tph-desktop-accent": `color-mix(in srgb, ${accent} 32%, #7cd1ff 68%)`,
    "--tph-cta-bg": `linear-gradient(135deg, ${accent} 0%, color-mix(in srgb, ${accent} 72%, #001b48 28%) 100%)`,
    "--tph-cta-fg": "#ffffff",
    "--tph-droplet": "#ffffff",
    "--tph-icon-fg": accent,
  } as CSSProperties;
}

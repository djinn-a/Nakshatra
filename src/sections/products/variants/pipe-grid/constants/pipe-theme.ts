// Single responsibility: Theme-adaptive Light/Dark CSS variable mapper for Pipe Grid Products.
import type { CSSProperties } from "react";
import type { SurfaceTokens } from "@/types";

export function resolvePipeGridThemeVars(t: SurfaceTokens): CSSProperties {
  return {
    "--pp-bg": t.bg,
    "--pp-fg": t.fg,
    "--pp-muted": t.mutedFg,
    "--pp-card-bg": t.cardBg,
    "--pp-border": t.border,
    "--pp-accent": t.accentBg,
    "--pp-accent-fg": t.accentFg,
    "--pp-border-hover": `color-mix(in srgb, ${t.accentBg} 45%, ${t.border} 55%)`,
  } as CSSProperties;
}

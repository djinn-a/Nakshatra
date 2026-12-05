// Single responsibility: Exact YashPipe grad3Dark & floating card palette for Product Hero.
import type { CSSProperties } from "react";
import type { SurfaceVariant, ThemePreset } from "@/types";

export function resolveProductHeroThemeVars(_theme: ThemePreset, _surface?: SurfaceVariant): CSSProperties {
  return {
    "--ph-bg-bottom": "#011D46",
    "--ph-bg-mid": "#001B41",
    "--ph-bg-top": "#004AAD",
    "--ph-fg": "#FFFFFF",
    "--ph-breadcrumb-current": "#7CD1FF",
    "--ph-card-bg": "#FAFCFF",
    "--ph-card-border": "#E8F1FF",
    "--ph-card-fg": "#000000",
    "--ph-card-muted": "#5E676D",
    "--ph-cta-bg": "#FFFFFF",
    "--ph-cta-fg": "#004AAD",
    "--ph-droplet": "#003B8A",
  } as CSSProperties;
}

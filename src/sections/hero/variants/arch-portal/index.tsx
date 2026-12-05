import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../schema";
import { ArchHeroClientBoundary } from "./components/arch-hero-client-boundary";
import { ArchHeroMediaStage } from "./components/arch-hero-media-stage";
import { ArchInvertedTitle } from "./components/arch-inverted-title";
import { ArchPortalVeil } from "./components/arch-portal-veil";
import { ArchVisionSubcopy } from "./components/arch-vision-subcopy";
import fbStyles from "./styles/arch-hero-fallback.module.css";
import trackStyles from "./styles/arch-hero-track.module.css";

export function ArchPortalHero({ config, theme, surface, resolvedTokens }: SectionRendererProps<HeroConfig>) {
  const c = { ...HERO_DEFAULT_CONFIG, ...config };
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  const vars = {
    "--arch-bg": isDark ? "#09090b" : "#f5f2ea",
    "--arch-heading": isDark ? "#fafafa" : "#1d4734",
    "--arch-body": isDark ? "#a1a1aa" : "#292524",
  } as CSSProperties;

  return (
    <section aria-label={c.srSummary} style={vars} className={`${trackStyles.heroTrack} ${fbStyles.fbTrack}`}>
      <div className={`${trackStyles.stickyViewport} ${fbStyles.fbSticky}`}>
        <ArchHeroClientBoundary />
        <ArchHeroMediaStage imageUrl={c.imageUrl} alt={c.heroTitle} />
        <ArchInvertedTitle title={c.heroTitle} />
        <ArchPortalVeil title={c.heroTitle} />
        <ArchVisionSubcopy heading={c.visionHeading} body={c.visionBody} />
      </div>
    </section>
  );
}

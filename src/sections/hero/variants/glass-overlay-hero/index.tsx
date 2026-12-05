import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../schema";
import { HeroHeading } from "./components/hero-heading";
import { HeroOverlayCard } from "./components/hero-overlay-card";
import { GLASS_HERO_DATA } from "./data";
import styles from "./styles/hero-shell.module.css";

export function GlassOverlayHero({ config, theme, resolvedTokens }: SectionRendererProps<HeroConfig>) {
  const cfg = { ...HERO_DEFAULT_CONFIG, ...config };
  const eyebrow = GLASS_HERO_DATA.eyebrow;
  const titleDesktop = GLASS_HERO_DATA.titleDesktop;
  const imageSrc = cfg.imageUrl?.startsWith("/") ? cfg.imageUrl : GLASS_HERO_DATA.imageSrc;
  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg,
    "--ns-accent": resolvedTokens.accentBg, "--ns-accent-fg": resolvedTokens.accentFg,
    "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section className={styles.section} style={cssVars}>
      <div className={styles.container}>
        <HeroHeading eyebrow={eyebrow} titleDesktop={titleDesktop} />
        <div className={styles.mediaBox}>
          <img src={imageSrc} alt={GLASS_HERO_DATA.imageAlt} className={styles.mediaImg} />
          <div className={styles.mediaScrim} aria-hidden />
          <HeroOverlayCard
            cardEyebrow={GLASS_HERO_DATA.cardEyebrow}
            cardTitle={GLASS_HERO_DATA.cardTitle}
            cardBody={GLASS_HERO_DATA.cardBody}
            primaryCta={GLASS_HERO_DATA.primaryCta}
            secondaryCta={GLASS_HERO_DATA.secondaryCta}
          />
        </div>
      </div>
    </section>
  );
}


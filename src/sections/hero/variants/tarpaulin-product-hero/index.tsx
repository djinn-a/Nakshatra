"use client";
// Single responsibility: Theme-adaptive TarpaulinProductHero root component with sloped SVG backdrop & split layout.

import type { SectionRendererProps } from "@/types";
import type { HeroConfig } from "../../schema";
import { TarpaulinHeroBg } from "./components/tarpaulin-hero-bg";
import { TarpaulinHeroContent } from "./components/tarpaulin-hero-content";
import { TarpaulinHeroMedia } from "./components/tarpaulin-hero-media";
import { resolveTarpaulinHeroThemeVars } from "./constants/tarpaulin-hero-theme";
import styles from "./styles/tarpaulin-hero-shell.module.css";
import { resolveTarpaulinHeroConfig } from "./utils/resolve-tarpaulin-hero-config";

export function TarpaulinProductHero({ config, theme, surface, resolvedTokens }: SectionRendererProps<HeroConfig>) {
  const data = resolveTarpaulinHeroConfig(config);
  const vars = resolveTarpaulinHeroThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={data.title} style={vars} className={styles.section}>
      <div className={styles.desktopBgWrap} aria-hidden="true">
        <TarpaulinHeroBg variant="desktop" className={styles.desktopBgSvg} />
      </div>
      <div className={styles.container}>
        <TarpaulinHeroContent
          breadcrumbItems={data.breadcrumbItems}
          title={data.title}
          description={data.description}
          ctaText={data.ctaText}
          ctaHref={data.ctaHref}
        />
        <TarpaulinHeroMedia imageSrc={data.imageSrc} imageAlt={data.imageAlt} />
      </div>
    </section>
  );
}

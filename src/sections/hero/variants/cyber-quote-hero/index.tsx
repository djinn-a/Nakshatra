// Single responsibility: Cyber Quote Hero variant shell (Breadcrumb + Hero Copy + Banner).
import type { SectionRendererProps } from "@/types";
import type { HeroConfig } from "../../schema";
import { HeroBreadcrumb } from "./components/hero-breadcrumb";
import { HeroCtaButton } from "./components/hero-cta-button";
import { HeroMedia } from "./components/hero-media";
import { resolveCyberHeroData } from "./constants/hero-data";
import { resolveCyberHeroThemeVars } from "./constants/hero-theme";
import styles from "./styles/hero-shell.module.css";

export function CyberQuoteHero({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<HeroConfig>>) {
  const data = resolveCyberHeroData(config);
  const themeVars = resolveCyberHeroThemeVars(theme, resolvedTokens);

  return (
    <section id="cyber-hero" aria-label={data.title} style={themeVars} className={styles.section}>
      <div className={styles.container}>
        <HeroBreadcrumb items={data.breadcrumbs} />
        <div className={styles.copyCol}>
          <p className={styles.eyebrow}>{data.eyebrow}</p>
          <h1 className={styles.title}>{data.title}</h1>
          <p className={styles.description}>{data.description}</p>
          <HeroCtaButton label={data.ctaLabel} href={data.ctaHref} />
        </div>
        <HeroMedia
          src={data.imageSrc}
          alt={data.imageAlt}
          quote={data.quote}
          quoteAuthor={data.quoteAuthor}
        />
      </div>
    </section>
  );
}

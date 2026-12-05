// Single responsibility: Collage Split Hero variant shell (Breadcrumb + Split Copy + Media Stage).
import type { SectionRendererProps } from "@/types";
import type { HeroConfig } from "../../schema";
import { CollageBreadcrumb } from "./components/collage-breadcrumb";
import { CollageCtaButton } from "./components/collage-cta-button";
import { CollageMediaStage } from "./components/collage-media-stage";
import { resolveCollageHeroData } from "./constants/collage-hero-data";
import { resolveCollageHeroThemeVars } from "./constants/collage-hero-theme";
import styles from "./styles/collage-hero.module.css";

export function CollageSplitHero({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<HeroConfig>>) {
  const data = resolveCollageHeroData(config);
  const themeVars = resolveCollageHeroThemeVars(theme, resolvedTokens);

  return (
    <section
      id="collage-split-hero"
      aria-label={data.title}
      style={themeVars}
      className={styles.section}
    >
      <div className={styles.container}>
        <CollageBreadcrumb items={data.breadcrumbs} />
        <div className={styles.row}>
          <div className={styles.textCol}>
            <span className={styles.eyebrow}>{data.eyebrow}</span>
            <h1 className={styles.title}>{data.title}</h1>
            <p className={styles.desc}>{data.description}</p>
            <CollageCtaButton label={data.ctaLabel} href={data.ctaHref} />
          </div>
          <CollageMediaStage
            mainImage={data.mainImage}
            secondaryImage={data.secondaryImage}
          />
        </div>
      </div>
    </section>
  );
}

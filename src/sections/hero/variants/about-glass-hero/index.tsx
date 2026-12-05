// Single responsibility: About Glass Hero section combining rounded banner & glass overlay card.
import type { SectionRendererProps } from "@/types";
import type { HeroConfig } from "../../schema";
import { AboutHeroCard } from "./components/about-hero-card";
import { resolveAboutHeroData } from "./constants/about-hero-data";
import { resolveAboutHeroThemeVars } from "./constants/about-hero-theme";
import styles from "./styles/about-hero-layout.module.css";

export function AboutGlassHero({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<HeroConfig>>) {
  const data = resolveAboutHeroData(config);
  const themeVars = resolveAboutHeroThemeVars(theme, surface);

  return (
    <section aria-label={data.title} style={themeVars} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.banner}>
          <div className={styles.mediaLayer}>
            <img src={data.imageSrc} alt={data.imageAlt} className={styles.image} />
            <div className={styles.scrim} />
          </div>
          <AboutHeroCard
            eyebrow={data.eyebrow}
            title={data.title}
            body={data.body}
            ctaLabel={data.ctaLabel}
          />
        </div>
      </div>
    </section>
  );
}

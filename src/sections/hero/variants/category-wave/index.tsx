"use client";
// Single responsibility: Theme-adaptive Category Wave Hero variant with curved veil, dual-placement client badge, and 4-stat strip.
import { useId } from "react";
import type { SectionRendererProps } from "@/types";
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../schema";
import { WaveBackground } from "./components/wave-background";
import { WaveClientCard } from "./components/wave-client-card";
import { WaveContent } from "./components/wave-content";
import { WaveStats } from "./components/wave-stats";
import { resolveWaveHeroCopy } from "./constants/wave-hero.data";
import { resolveWaveThemeVars } from "./constants/wave-theme";
import styles from "./styles/wave-shell.module.css";

export function CategoryWaveHero({ config, theme, surface }: SectionRendererProps<HeroConfig>) {
  const headingId = useId();
  const c = { ...HERO_DEFAULT_CONFIG, ...config };
  const copy = resolveWaveHeroCopy(c);
  const vars = resolveWaveThemeVars(theme, surface);

  return (
    <section aria-labelledby={headingId} style={vars} className={styles.section}>
      <WaveBackground src={copy.imageUrl} alt={copy.imageAlt} />
      <div className={styles.shell}>
        <div className={styles.leftCol}>
          <WaveClientCard badge={copy.clientBadge} placement="mobile" />
          <WaveContent
            breadcrumbs={copy.breadcrumbs}
            title={copy.title}
            description={copy.description}
            ctaText={copy.ctaText}
            ctaLink={copy.ctaLink}
            headingId={headingId}
          />
        </div>
        <div className={styles.rightCol}>
          <WaveClientCard badge={copy.clientBadge} placement="desktop" />
          <WaveStats stats={copy.stats} />
        </div>
      </div>
    </section>
  );
}

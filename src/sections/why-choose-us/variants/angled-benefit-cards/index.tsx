"use client";
// Single responsibility: Theme-adaptive AngledBenefitCardsWhyChooseUs variant (mobile snap carousel -> 2-col -> 4-col).

import type { SectionRendererProps } from "@/types";
import type { WhyChooseUsConfig } from "../../schema";
import { AngledBenefitCard } from "./components/angled-benefit-card";
import { AngledBenefitEyebrow } from "./components/angled-benefit-eyebrow";
import { CarouselNavigation } from "./components/carousel-navigation";
import { resolveAngledCardsThemeVars } from "./constants/angled-cards-theme";
import { useCarouselScroll } from "./hooks/use-carousel-scroll";
import styles from "./styles/angled-cards.module.css";
import { resolveAngledCardsConfig } from "./utils/resolve-angled-cards-config";

export function AngledBenefitCardsWhyChooseUs({ config, theme, surface, resolvedTokens }: SectionRendererProps<WhyChooseUsConfig>) {
  const data = resolveAngledCardsConfig(config);
  const vars = resolveAngledCardsThemeVars(theme, surface, resolvedTokens);
  const { ref, canScrollPrev, canScrollNext, scrollPrev, scrollNext } = useCarouselScroll<HTMLDivElement>();
  const cardGroups = Array.from({ length: Math.ceil(data.cards.length / 2) }, (_, g) => data.cards.slice(g * 2, g * 2 + 2));

  return (
    <section aria-label={data.heading} style={vars} className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <AngledBenefitEyebrow text={data.eyebrow} />
          <h2 className={styles.heading}>{data.heading}</h2>
        </header>
        <div className={styles.carouselWrap}>
          <div ref={ref} className={styles.track} role="region" aria-label="Pipe benefits list" tabIndex={0}>
            {cardGroups.map((group, gIdx) => (
              <div key={`slide-${gIdx}`} className={styles.slideGroup}>
                {group.map((card, idx) => (
                  <AngledBenefitCard key={card.id} card={card} index={gIdx * 2 + idx} />
                ))}
              </div>
            ))}
          </div>
          <CarouselNavigation onPrev={scrollPrev} onNext={scrollNext} canScrollPrev={canScrollPrev} canScrollNext={canScrollNext} />
        </div>
      </div>
    </section>
  );
}

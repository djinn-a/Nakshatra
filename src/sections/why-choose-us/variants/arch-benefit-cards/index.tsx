"use client";
// Single responsibility: Theme-adaptive ArchBenefitCardsWhyChooseUs variant (2-up mobile carousel -> 2-col -> 4-col).

import type { SectionRendererProps } from "@/types";
import type { WhyChooseUsConfig } from "../../schema";
import { ArchBenefitCard } from "./components/arch-benefit-card";
import { ArchBenefitEyebrow } from "./components/arch-benefit-eyebrow";
import { CarouselNavigation } from "./components/carousel-navigation";
import { resolveArchCardsThemeVars } from "./constants/arch-cards-theme";
import { useCarouselScroll } from "./hooks/use-carousel-scroll";
import grid from "./styles/arch-cards-grid.module.css";
import shell from "./styles/arch-cards-shell.module.css";
import { resolveArchCardsConfig } from "./utils/resolve-card-config";

export function ArchBenefitCardsWhyChooseUs({ config, theme, surface, resolvedTokens }: SectionRendererProps<WhyChooseUsConfig>) {
  const data = resolveArchCardsConfig(config);
  const vars = resolveArchCardsThemeVars(theme, surface, resolvedTokens);
  const { ref, canScrollPrev, canScrollNext, scrollPrev, scrollNext } = useCarouselScroll<HTMLDivElement>();

  return (
    <section aria-label={data.heading} style={vars} className={shell.section}>
      <div className={shell.container}>
        <header className={shell.header}>
          <ArchBenefitEyebrow text={data.eyebrow} />
          <h2 className={shell.heading}>{data.heading}</h2>
        </header>
        <div className={grid.carouselWrap}>
          <div ref={ref} className={grid.track} role="region" aria-label="Product benefits list" tabIndex={0}>
            {data.cards.map((card, index) => (
              <ArchBenefitCard key={card.id} card={card} index={index} />
            ))}
          </div>
          <CarouselNavigation onPrev={scrollPrev} onNext={scrollNext} canScrollPrev={canScrollPrev} canScrollNext={canScrollNext} />
        </div>
      </div>
    </section>
  );
}

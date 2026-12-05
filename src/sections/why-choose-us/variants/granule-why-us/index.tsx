"use client";
// Single responsibility: Theme-adaptive GranuleWhyUs variant root component (2-up mobile carousel -> 2-col -> 4-col).
import type { SectionRendererProps } from "@/types";
import type { WhyChooseUsConfig } from "../../schema";
import { CarouselNavigation } from "./components/carousel-navigation";
import { GranuleWhyCard } from "./components/granule-why-card";
import { GranuleWhyEyebrow } from "./components/granule-why-eyebrow";
import { resolveGranuleWhyThemeVars } from "./constants/granule-why-theme";
import { useCarouselScroll } from "./hooks/use-carousel-scroll";
import grid from "./styles/granule-why-grid.module.css";
import shell from "./styles/granule-why-shell.module.css";
import { resolveGranuleWhyConfig } from "./utils/resolve-granule-why-config";

export function GranuleWhyUs({ config, theme, surface, resolvedTokens }: SectionRendererProps<WhyChooseUsConfig>) {
  const data = resolveGranuleWhyConfig(config);
  const vars = resolveGranuleWhyThemeVars(theme, surface, resolvedTokens);
  const { ref, canScrollPrev, canScrollNext, scrollPrev, scrollNext } = useCarouselScroll<HTMLDivElement>();

  return (
    <section aria-label={data.heading} style={vars} className={shell.section}>
      <div className={shell.container}>
        <header className={shell.header}>
          <GranuleWhyEyebrow text={data.eyebrow} />
          <h2 className={shell.heading}>{data.heading}</h2>
        </header>
        <div className={grid.carouselWrap}>
          <div ref={ref} className={grid.track} role="region" aria-label="Granule benefits" tabIndex={0}>
            {data.cards.map((card) => (
              <GranuleWhyCard key={card.id} card={card} />
            ))}
          </div>
          <CarouselNavigation onPrev={scrollPrev} onNext={scrollNext} canScrollPrev={canScrollPrev} canScrollNext={canScrollNext} />
        </div>
      </div>
    </section>
  );
}

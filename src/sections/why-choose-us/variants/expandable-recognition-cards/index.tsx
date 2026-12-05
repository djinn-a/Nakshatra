"use client";

import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { WHY_CHOOSE_US_DEFAULT_CONFIG, type WhyChooseUsConfig } from "../../schema";
import { CarouselControls } from "./components/carousel-controls";
import { RecognitionCard } from "./components/recognition-card";
import { RECOGNITION_DATA } from "./data";
import { useSnapCarousel } from "./hooks/use-snap-carousel";
import styles from "./styles/recognition-shell.module.css";

export function ExpandableRecognitionCardsWhyUs({ config, theme, resolvedTokens }: SectionRendererProps<WhyChooseUsConfig>) {
  const cfg = { ...WHY_CHOOSE_US_DEFAULT_CONFIG, ...config };
  const items = RECOGNITION_DATA.items;
  const { scrollerRef, activeIndex, pageCount, scrollToIndex, scrollPrev, scrollNext, canScrollPrev, canScrollNext, onScrollerScroll } = useSnapCarousel(items.length);
  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg,
    "--ns-muted": resolvedTokens.mutedFg, "--ns-card": resolvedTokens.cardBg,
    "--ns-border": resolvedTokens.border, "--ns-accent": resolvedTokens.accentBg,
    "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="recognition" className={styles.section} style={cssVars}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{cfg.eyebrow || RECOGNITION_DATA.eyebrow}</p>
          <h2 className={styles.title}>{RECOGNITION_DATA.title}</h2>
          <p className={styles.subtitle}>{RECOGNITION_DATA.description}</p>
        </div>
        <div ref={scrollerRef} onScroll={onScrollerScroll} className={styles.track}>
          {items.map((item) => (<RecognitionCard key={item.id} item={item} />))}
        </div>
        <CarouselControls
          count={pageCount}
          activeIndex={activeIndex}
          onPrev={scrollPrev}
          onNext={scrollNext}
          onDotClick={scrollToIndex}
          canScrollPrev={canScrollPrev}
          canScrollNext={canScrollNext}
          className={styles.mobileOnly}
        />
      </div>
    </section>
  );
}

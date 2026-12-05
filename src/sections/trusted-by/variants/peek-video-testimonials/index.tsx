"use client";

import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { TRUSTED_BY_DEFAULT_CONFIG, type TrustedByConfig } from "../../schema";
import { CarouselControls } from "./components/carousel-controls";
import { TestimonialCard } from "./components/testimonial-card";
import { PEEK_TESTIMONIALS_DATA } from "./data";
import { useSnapCarousel } from "./hooks/use-snap-carousel";
import styles from "./styles/testimonials-shell.module.css";

export function PeekVideoTestimonialsTrustedBy({ config, theme, resolvedTokens }: SectionRendererProps<TrustedByConfig>) {
  const cfg = { ...TRUSTED_BY_DEFAULT_CONFIG, ...config };
  const items = PEEK_TESTIMONIALS_DATA.items;
  const { scrollerRef, activeIndex, pageCount, hasOverflow, scrollToIndex, scrollPrev, scrollNext, canScrollPrev, canScrollNext, onScrollerScroll } = useSnapCarousel(items.length);
  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg,
    "--ns-muted": resolvedTokens.mutedFg, "--ns-card": resolvedTokens.cardBg,
    "--ns-border": resolvedTokens.border, "--ns-accent": resolvedTokens.accentBg,
    "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="testimonials" className={styles.section} style={cssVars}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{PEEK_TESTIMONIALS_DATA.eyebrow}</p>
          <h2 className={styles.title}>{cfg.heading || PEEK_TESTIMONIALS_DATA.title}</h2>
          <p className={styles.subtitle}>{PEEK_TESTIMONIALS_DATA.description}</p>
        </div>
        <div ref={scrollerRef} onScroll={onScrollerScroll} className={styles.track}>
          {items.map((item) => (<TestimonialCard key={item.id} item={item} />))}
        </div>
        {hasOverflow ? (
          <CarouselControls
            count={pageCount}
            activeIndex={activeIndex}
            onPrev={scrollPrev}
            onNext={scrollNext}
            onDotClick={scrollToIndex}
            canScrollPrev={canScrollPrev}
            canScrollNext={canScrollNext}
          />
        ) : null}
      </div>
    </section>
  );
}

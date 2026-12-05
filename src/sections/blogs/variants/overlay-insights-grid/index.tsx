"use client";

import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { BLOGS_DEFAULT_CONFIG, type BlogsConfig } from "../../schema";
import { CarouselControls } from "./components/carousel-controls";
import { InsightCard } from "./components/insight-card";
import { OVERLAY_INSIGHTS_DATA } from "./data";
import { useSnapCarousel } from "./hooks/use-snap-carousel";
import styles from "./styles/insights-shell.module.css";

export function OverlayInsightsGridBlogs({ config, theme, resolvedTokens }: SectionRendererProps<BlogsConfig>) {
  const cfg = { ...BLOGS_DEFAULT_CONFIG, ...config };
  const insights = OVERLAY_INSIGHTS_DATA.insights;
  const title = cfg.heading || OVERLAY_INSIGHTS_DATA.title;
  const { scrollerRef, activeIndex, pageCount, scrollToIndex, scrollPrev, scrollNext, canScrollPrev, canScrollNext, onScrollerScroll } = useSnapCarousel(insights.length);
  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg,
    "--ns-muted": resolvedTokens.mutedFg, "--ns-border": resolvedTokens.border,
    "--ns-accent": resolvedTokens.accentBg, "--ns-font-display": theme.fontDisplay,
    "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="insights" className={styles.section} style={cssVars}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{OVERLAY_INSIGHTS_DATA.eyebrow}</p>
          <h2 className={styles.title}>{title}</h2>
        </div>
        <div ref={scrollerRef} onScroll={onScrollerScroll} className={styles.track}>
          {insights.map((item) => (<InsightCard key={item.id} item={item} />))}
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

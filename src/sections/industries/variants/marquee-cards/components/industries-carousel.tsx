"use client";

import type { IndustryCardItem } from "../../../schema";
import { useCarouselScroll } from "../hooks/use-carousel-scroll";
import styles from "../styles/industries-carousel.module.css";
import { CarouselNavigation } from "./carousel-navigation";
import { InfiniteSlider } from "./infinite-slider";
import { IndustryCard } from "./industry-card";

interface IndustriesCarouselProps {
  industries: readonly IndustryCardItem[];
  speedSeconds: number;
}

export function IndustriesCarousel({ industries, speedSeconds }: Readonly<IndustriesCarouselProps>) {
  const { ref, canScrollPrev, canScrollNext, scrollPrev, scrollNext } = useCarouselScroll();

  return (
    <div className={styles.carouselOuter}>
      <div className={styles.carouselBleed}>
        <div className={styles.edgeBlurLeft} aria-hidden="true" />
        <div className={styles.edgeBlurRight} aria-hidden="true" />
        <InfiniteSlider ariaLabel="Industries we serve" speedSeconds={speedSeconds} viewportRef={ref}>
          {industries.map((item, idx) => (
            <IndustryCard key={item.id || `industry-${idx}`} industry={item} />
          ))}
        </InfiniteSlider>
      </div>
      <CarouselNavigation
        onPrev={scrollPrev}
        onNext={scrollNext}
        canScrollPrev={canScrollPrev}
        canScrollNext={canScrollNext}
      />
    </div>
  );
}

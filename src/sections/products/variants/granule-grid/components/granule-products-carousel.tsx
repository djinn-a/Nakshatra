"use client";
// Single responsibility: Horizontal snap-scroll mobile/tablet carousel for GranuleGridProducts.
import type { ProductItem } from "../../../schema";
import { useCarouselScroll } from "../hooks/use-carousel-scroll";
import styles from "../styles/granule-carousel.module.css";
import { CarouselNavigation } from "./carousel-navigation";
import { GranuleProductCard } from "./granule-product-card";

interface Props {
  readonly products: readonly ProductItem[];
}

export function GranuleProductsCarousel({ products }: Readonly<Props>) {
  const { ref, canScrollPrev, canScrollNext, scrollPrev, scrollNext } = useCarouselScroll<HTMLDivElement>();

  return (
    <div className={styles.carouselWrap}>
      <div className={styles.viewportClip}>
        <div ref={ref} className={styles.track} tabIndex={0} role="region" aria-label="Plastic granule products">
          {products.map((product) => (
            <div key={product.id} className={styles.slide}>
              <GranuleProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
      <CarouselNavigation onPrev={scrollPrev} onNext={scrollNext} canScrollPrev={canScrollPrev} canScrollNext={canScrollNext} />
    </div>
  );
}

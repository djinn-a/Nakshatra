"use client";
// Single responsibility: Horizontal snap-scroll mobile/tablet carousel track with prev/next controls.
import type { ProductItem } from "../../../schema";
import { useCarouselScroll } from "../hooks/use-carousel-scroll";
import styles from "../styles/products-carousel.module.css";
import { CarouselNavigation } from "./carousel-navigation";
import { PipeProductCard } from "./pipe-product-card";

export interface ProductsCarouselProps {
  readonly products: readonly ProductItem[];
}

export function ProductsCarousel({ products }: ProductsCarouselProps) {
  const { ref, canScrollPrev, canScrollNext, scrollPrev, scrollNext } = useCarouselScroll<HTMLDivElement>();

  return (
    <div className={styles.root}>
      <div className={styles.viewport}>
        <div ref={ref} className={styles.track} tabIndex={0} role="region" aria-label="Pipe products">
          {products.map((product) => (
            <div key={product.id} className={styles.slide}>
              <PipeProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
      <CarouselNavigation onPrev={scrollPrev} onNext={scrollNext} canScrollPrev={canScrollPrev} canScrollNext={canScrollNext} />
    </div>
  );
}

// Single responsibility: Mobile/tablet horizontal snap-scroll carousel for Product Range.
"use client";

import type { ProductItem } from "../../../schema";
import { useCarouselScroll } from "../hooks/use-carousel-scroll";
import styles from "../styles/products-carousel.module.css";
import { CarouselNavigation } from "./carousel-navigation";
import { ProductCard } from "./product-card";

interface ProductsCarouselProps {
  products: readonly ProductItem[];
}

export function ProductsCarousel({ products }: Readonly<ProductsCarouselProps>) {
  const { ref, canScrollPrev, canScrollNext, scrollPrev, scrollNext } = useCarouselScroll<HTMLDivElement>();

  return (
    <div className={styles.wrapper}>
      <div className={styles.trackOuter}>
        <div ref={ref} className={styles.track} tabIndex={0} role="region" aria-label="Products carousel">
          {products.map((product) => (
            <div key={product.id} className={styles.slide}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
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

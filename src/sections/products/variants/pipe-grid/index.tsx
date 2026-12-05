"use client";
// Single responsibility: Theme-adaptive Pipe Grid Products section switching between desktop grid and mobile snap carousel.
import { useId } from "react";
import type { SectionRendererProps } from "@/types";
import { PRODUCTS_DEFAULT_CONFIG, type ProductsConfig } from "../../schema";
import { PipeProductCard } from "./components/pipe-product-card";
import { ProductsCarousel } from "./components/products-carousel";
import { ProductsHeader } from "./components/products-header";
import { resolvePipeProductsConfig } from "./constants/pipe-products.data";
import { resolvePipeGridThemeVars } from "./constants/pipe-theme";
import styles from "./styles/products-shell.module.css";

export function PipeGridProducts({ config, resolvedTokens }: SectionRendererProps<ProductsConfig>) {
  const headingId = useId();
  const resolved = resolvePipeProductsConfig({ ...PRODUCTS_DEFAULT_CONFIG, ...config });
  const vars = resolvePipeGridThemeVars(resolvedTokens);

  return (
    <section aria-labelledby={headingId} style={vars} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.headerWrap}>
          <ProductsHeader
            headingId={headingId}
            eyebrow={resolved.eyebrow}
            heading={resolved.heading}
            descriptionDesktop={resolved.descriptionDesktop}
            descriptionMobile={resolved.descriptionMobile}
          />
        </div>
        <div className={styles.desktopGrid}>
          {resolved.products.map((product) => (
            <PipeProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className={styles.mobileCarousel}>
          <ProductsCarousel products={resolved.products} />
        </div>
      </div>
    </section>
  );
}

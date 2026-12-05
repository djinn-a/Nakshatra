"use client";
// Single responsibility: Theme-adaptive GranuleGridProducts variant root component.
import { useId } from "react";
import type { SectionRendererProps } from "@/types";
import { PRODUCTS_DEFAULT_CONFIG, type ProductsConfig } from "../../schema";
import { GranuleProductCard } from "./components/granule-product-card";
import { GranuleProductsCarousel } from "./components/granule-products-carousel";
import { GranuleProductsHeader } from "./components/granule-products-header";
import { resolveGranuleProductsConfig } from "./constants/granule-products.data";
import { resolveGranuleGridThemeVars } from "./constants/granule-theme";
import styles from "./styles/granule-shell.module.css";

export function GranuleGridProducts({ config, theme, surface, resolvedTokens }: SectionRendererProps<ProductsConfig>) {
  const headingId = useId();
  const resolved = resolveGranuleProductsConfig({ ...PRODUCTS_DEFAULT_CONFIG, ...config });
  const vars = resolveGranuleGridThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-labelledby={headingId} style={vars} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.headerWrap}>
          <GranuleProductsHeader
            headingId={headingId}
            eyebrow={resolved.eyebrow}
            heading={resolved.heading}
            descriptionDesktop={resolved.descriptionDesktop}
            descriptionMobile={resolved.descriptionMobile}
          />
        </div>
        <div className={styles.desktopGrid}>
          {resolved.products.map((product) => (
            <GranuleProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className={styles.mobileCarousel}>
          <GranuleProductsCarousel products={resolved.products} />
        </div>
      </div>
    </section>
  );
}

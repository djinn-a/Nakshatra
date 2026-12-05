// Single responsibility: Token-driven Product Range variant root component.
import { useId } from "react";
import type { SectionRendererProps } from "@/types";
import { PRODUCTS_DEFAULT_CONFIG, type ProductsConfig } from "../../schema";
import { ProductCard } from "./components/product-card";
import { ProductsCarousel } from "./components/products-carousel";
import { ProductsHeader } from "./components/products-header";
import { resolveProductRangeThemeVars } from "./constants/product-range-theme";
import styles from "./styles/product-range-layout.module.css";

export function ProductRangeSection({ config, theme, surface }: SectionRendererProps<ProductsConfig>) {
  const c = { ...PRODUCTS_DEFAULT_CONFIG, ...config };
  const headingId = useId();
  const vars = resolveProductRangeThemeVars(theme, surface);

  return (
    <section aria-labelledby={headingId} style={vars} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.headerPad}>
          <ProductsHeader
            eyebrow={c.eyebrow}
            heading={c.heading}
            headingId={headingId}
            descriptionDesktop={c.descriptionDesktop}
            descriptionMobile={c.descriptionMobile}
          />
        </div>
        <div className={styles.desktopGrid}>
          {c.products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
        <div className={styles.mobileCarousel}>
          <ProductsCarousel products={c.products} />
        </div>
      </div>
    </section>
  );
}

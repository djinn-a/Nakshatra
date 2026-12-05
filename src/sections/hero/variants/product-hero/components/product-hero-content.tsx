// Single responsibility: Product Hero left copy column (breadcrumb, H1, description, CTA).
import type { BreadcrumbItem } from "../constants/product-hero.data";
import styles from "../styles/product-hero-content.module.css";
import { ProductHeroBreadcrumb } from "./product-hero-breadcrumb";
import { SlingshotCta } from "./slingshot-cta";

interface ProductHeroContentProps {
  breadcrumbItems: readonly BreadcrumbItem[];
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
}

export function ProductHeroContent({
  breadcrumbItems,
  title,
  description,
  ctaText,
  ctaHref,
}: Readonly<ProductHeroContentProps>) {
  return (
    <div className={styles.contentWrapper}>
      <div className={styles.contentRow}>
        <ProductHeroBreadcrumb items={breadcrumbItems} />
      </div>
      <div className={styles.headingGroup}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>
      <div className={`${styles.contentRow} ${styles.ctaRow}`}>
        <SlingshotCta label={ctaText} href={ctaHref} />
      </div>
    </div>
  );
}

// Single responsibility: Token-driven Product Hero variant root component.
import type { SectionRendererProps } from "@/types";
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../schema";
import { ProductHeroContent } from "./components/product-hero-content";
import { ProductHeroMedia } from "./components/product-hero-media";
import { resolveProductHeroThemeVars } from "./constants/product-hero-theme";
import { resolveProductHeroData } from "./constants/product-hero.data";
import styles from "./styles/product-hero-shell.module.css";

export function ProductHero({ config, theme, surface }: SectionRendererProps<HeroConfig>) {
  const merged = { ...HERO_DEFAULT_CONFIG, ...config };
  const data = resolveProductHeroData(merged);
  const vars = resolveProductHeroThemeVars(theme, surface);

  return (
    <section aria-label={data.title} style={vars} className={styles.section}>
      <div className={styles.container}>
        <ProductHeroContent
          breadcrumbItems={data.breadcrumbItems}
          title={data.title}
          description={data.description}
          ctaText={data.ctaText}
          ctaHref={data.ctaHref}
        />
        <ProductHeroMedia
          mainImageSrc={data.mainImageSrc}
          alt={data.title}
          helpChat={data.helpChat}
          clientServed={data.clientServed}
        />
      </div>
    </section>
  );
}

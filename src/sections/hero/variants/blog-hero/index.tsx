// Single responsibility: Token-driven BlogHero variant root component.
import type { SectionRendererProps } from "@/types";
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../schema";
import { BlogHeroBanner } from "./components/blog-hero-banner";
import { BlogSearchBar } from "./components/blog-search-bar";
import { resolveBlogHeroData } from "./constants/blog-hero-data";
import { resolveBlogHeroThemeVars } from "./constants/blog-hero-theme";
import styles from "./styles/blog-hero-shell.module.css";

export function BlogHero({ config, theme, surface, resolvedTokens }: SectionRendererProps<HeroConfig>) {
  const merged = { ...HERO_DEFAULT_CONFIG, ...config };
  const data = resolveBlogHeroData(merged);
  const vars = resolveBlogHeroThemeVars(theme, surface, resolvedTokens);
  const ariaTitle = data.titleLines.filter(Boolean).join(" ");

  return (
    <section id="blog-hero" aria-label={ariaTitle} style={vars} className={styles.section}>
      <BlogHeroBanner bannerImageSrc={data.bannerImageSrc} bannerImageAlt={data.bannerImageAlt} />
      <div className={styles.content}>
        <div className={styles.copyStack}>
          <h1 className={styles.heading}>
            {data.titleLines[0]}
            {data.titleLines[1] ? (
              <>
                <br />
                {data.titleLines[1]}
              </>
            ) : null}
          </h1>
          <p className={styles.subtitle}>{data.subtitle}</p>
        </div>
        <BlogSearchBar
          placeholder={data.searchPlaceholder}
          buttonAriaLabel={data.searchButtonAriaLabel}
        />
      </div>
    </section>
  );
}

// Single responsibility: 50/50 Split Solutions Hero variant shell.
import type { SectionRendererProps } from "@/types";
import type { HeroConfig } from "../../schema";
import { SolutionsCtaButton } from "./components/solutions-cta-button";
import { resolveSolutionsHeroData } from "./constants/solutions-hero-data";
import { resolveSolutionsHeroThemeVars } from "./constants/solutions-hero-theme";
import layout from "./styles/solutions-hero-layout.module.css";
import typeStyles from "./styles/solutions-hero-type.module.css";

export function SolutionsSplitHero({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<HeroConfig>>) {
  const data = resolveSolutionsHeroData(config);
  const themeVars = resolveSolutionsHeroThemeVars(theme, surface);

  return (
    <section
      id="solutions-hero"
      aria-label={data.titleDesktop}
      style={themeVars}
      className={layout.section}
    >
      <div className={layout.container}>
        <div className={layout.textCol}>
          <h4 className={typeStyles.eyebrow}>{data.eyebrow}</h4>
          <h1 className={typeStyles.heading}>
            <span className={typeStyles.titleMobile}>{data.titleMobile}</span>
            <span className={typeStyles.titleDesktop}>{data.titleDesktop}</span>
          </h1>
          <p className={typeStyles.body}>{data.body}</p>
          <SolutionsCtaButton label={data.ctaLabel} href={data.ctaHref} />
        </div>
        <div className={layout.mediaCol}>
          <div className={layout.imageBox}>
            <img src={data.imageSrc} alt={data.imageAlt} className={layout.image} />
          </div>
        </div>
      </div>
    </section>
  );
}

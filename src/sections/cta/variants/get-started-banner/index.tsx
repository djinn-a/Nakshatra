// Single responsibility: Exact YashPipe Get Started Banner CTA root component.
import type { SectionRendererProps } from "@/types";
import type { CtaConfig } from "../../schema";
import { GetStartedContent } from "./components/get-started-content";
import { GetStartedMedia } from "./components/get-started-media";
import { resolveGetStartedThemeVars } from "./constants/get-started-theme";
import { resolveGetStartedData } from "./constants/resolve-get-started-data";
import styles from "./styles/get-started-shell.module.css";

export function GetStartedBanner({ config, theme, surface }: SectionRendererProps<CtaConfig>) {
  const c = resolveGetStartedData(config);
  const vars = resolveGetStartedThemeVars(theme, surface);

  return (
    <section aria-label={c.titleDesktop} style={vars} className={styles.section}>
      <div className={styles.outer}>
        <div className={styles.banner}>
          <div className={styles.bgLayerDesktop} aria-hidden="true">
            <img src={c.bgImageDesktopSrc} alt="" className={styles.bgImg} />
          </div>
          <div className={styles.bgLayerMobile} aria-hidden="true">
            <img src={c.bgImageMobileSrc} alt="" className={styles.bgImg} />
          </div>
          <div className={styles.inner}>
            <GetStartedContent
              eyebrowText={c.eyebrowText}
              titleDesktop={c.titleDesktop}
              titleMobile={c.titleMobile}
              descriptionDesktop={c.descriptionDesktop}
              descriptionMobile={c.descriptionMobile}
              ctaText={c.ctaText}
              ctaHref={c.ctaHref}
            />
            <GetStartedMedia mockupImageSrc={c.mockupImageSrc} badges={c.badges} card={c.card} />
          </div>
        </div>
      </div>
    </section>
  );
}

export const GetStartedBannerCta = GetStartedBanner;

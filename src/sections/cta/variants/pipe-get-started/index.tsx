// Single responsibility: Theme-adaptive Pipe Get Started CTA section with floating glass badges and slingshot CTA.
import type { SectionRendererProps } from "@/types";
import { CTA_DEFAULT_CONFIG, type CtaConfig } from "../../schema";
import { GetStartedContent } from "./components/get-started-content";
import { GetStartedMedia } from "./components/get-started-media";
import { resolveCtaThemeVars } from "./constants/cta-theme";
import styles from "./styles/banner-shell.module.css";

export function PipeGetStartedCta({ config, theme, surface }: SectionRendererProps<CtaConfig>) {
  const c = { ...CTA_DEFAULT_CONFIG, ...config };
  const badges = Array.isArray(c.badges) && c.badges.length > 0 ? c.badges : CTA_DEFAULT_CONFIG.badges;
  const card = c.card ? { ...CTA_DEFAULT_CONFIG.card, ...c.card } : CTA_DEFAULT_CONFIG.card;
  const vars = resolveCtaThemeVars(theme, surface);

  return (
    <section aria-label={c.titleDesktop || c.titleMobile} style={vars} className={styles.section}>
      <div className={styles.outerWrap}>
        <div className={styles.banner}>
          <div className={styles.bgLayer} aria-hidden="true">
            <img src={c.bgImageDesktopSrc} alt="" className={styles.bgImg} loading="lazy" />
            <div className={styles.bgOverlay} />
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
            <GetStartedMedia mockupImageSrc={c.mockupImageSrc} badges={badges} card={card} />
          </div>
        </div>
      </div>
    </section>
  );
}

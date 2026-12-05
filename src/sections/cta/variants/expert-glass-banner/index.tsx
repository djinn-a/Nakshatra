import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { CTA_DEFAULT_CONFIG, type CtaConfig } from "../../schema";
import { ExpertGlassCard } from "./components/expert-glass-card";
import { EXPERT_CTA_DATA } from "./data";
import styles from "./styles/cta-shell.module.css";

export function ExpertGlassBannerCta({ config, theme, resolvedTokens }: SectionRendererProps<CtaConfig>) {
  const cfg = { ...CTA_DEFAULT_CONFIG, ...config };
  const title = EXPERT_CTA_DATA.title || cfg.titleDesktop;
  const body = EXPERT_CTA_DATA.body || cfg.descriptionDesktop;
  const ctaLabel = cfg.ctaText || EXPERT_CTA_DATA.ctaLabel;
  const ctaHref = cfg.ctaHref || EXPERT_CTA_DATA.ctaHref;
  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-accent": resolvedTokens.accentBg,
    "--ns-accent-fg": resolvedTokens.accentFg, "--ns-font-display": theme.fontDisplay,
    "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <div id="cta" className={styles.outer} style={cssVars}>
      <section className={styles.banner}>
        <div className={styles.bgLayer} aria-hidden>
          <img src={EXPERT_CTA_DATA.backgroundSrcMobile} alt="" className={styles.bgMobile} />
          <img src={EXPERT_CTA_DATA.backgroundSrc} alt="" className={styles.bgDesktop} />
          <div className={styles.bgScrim} />
        </div>
        <div className={styles.content}>
          <div className={styles.copy}>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.body}>{body}</p>
          </div>
          <ExpertGlassCard
            expertName={EXPERT_CTA_DATA.expertName}
            portraitSrc={EXPERT_CTA_DATA.portraitSrc}
            ctaLabel={ctaLabel}
            ctaHref={ctaHref}
          />
        </div>
      </section>
    </div>
  );
}

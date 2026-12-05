import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { CTA_DEFAULT_CONFIG, type CtaConfig } from "../../schema";
import { CareerCard } from "./components/career-card";
import { PillCta } from "./components/pill-cta";
import { CAREERS_CARDS, CAREERS_INTRO } from "./data";
import grid from "./styles/grid.module.css";
import head from "./styles/header.module.css";
import mobile from "./styles/mobile.module.css";

export function CareersBentoCta({ config, theme, resolvedTokens }: SectionRendererProps<CtaConfig>) {
  const cfg = { ...CTA_DEFAULT_CONFIG, ...config };
  const ctaLabel = cfg.ctaText && cfg.ctaText !== CTA_DEFAULT_CONFIG.ctaText ? cfg.ctaText : "Explore Careers";
  const ctaHref = cfg.ctaHref || "#careers";

  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg, "--ns-muted": resolvedTokens.mutedFg,
    "--ns-card": resolvedTokens.cardBg, "--ns-border": resolvedTokens.border,
    "--ns-accent": resolvedTokens.accentBg, "--ns-accent-fg": resolvedTokens.accentFg,
    "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section className={`${head.section} ${mobile.section}`} style={cssVars} aria-label="Careers">
      <div className={`${head.head} ${mobile.head}`}>
        <h2 className={`${head.title} ${mobile.title}`}>
          <span>Ready to work</span>
          <em>with us?</em>
        </h2>
        <div className={`${head.side} ${mobile.side}`}>
          <p>{CAREERS_INTRO}</p>
          <PillCta href={ctaHref} label={ctaLabel} />
        </div>
      </div>
      <div className={`${grid.grid} ${mobile.grid}`}>
        {CAREERS_CARDS.map((card) => (
          <CareerCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}

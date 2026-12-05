import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../schema";
import frame from "./styles/hero-frame.module.css";
import mobile from "./styles/hero-mobile.module.css";

const DEFAULT_HERO_IMAGE = "/assets/images/terrace-lounge-sunset.webp";

export function NotchedEditorialHero({ config, theme, resolvedTokens }: SectionRendererProps<HeroConfig>) {
  const cfg = { ...HERO_DEFAULT_CONFIG, ...config };
  const imgSrc = cfg.imageUrl?.startsWith("/assets/images/") ? cfg.imageUrl : DEFAULT_HERO_IMAGE;
  const line1 = cfg.heroTitle && cfg.heroTitle !== HERO_DEFAULT_CONFIG.heroTitle ? cfg.heroTitle : "Building Tomorrow.";
  const line2 = cfg.visionHeading && cfg.visionHeading !== HERO_DEFAULT_CONFIG.visionHeading ? cfg.visionHeading : "Together.";

  const cssVars = {
    "--ns-bg": resolvedTokens.bg,
    "--ns-fg": resolvedTokens.fg,
    "--ns-accent": resolvedTokens.accentBg,
    "--ns-font-display": theme.fontDisplay,
    "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section className={`${frame.hero} ${mobile.hero}`} style={cssVars} aria-label="Editorial Hero">
      <div className={`${frame.frame} ${mobile.frame}`}>
        <img src={imgSrc} alt={cfg.srSummary || "Architectural terrace horizon"} className={frame.image} />
        <div className={frame.shade} aria-hidden="true" />
        <div className={`${frame.notch} ${mobile.notch}`} aria-hidden="true" />
        <h1 className={`${frame.title} ${mobile.title}`}>
          <span className={`${frame.line1} ${mobile.line1}`}>{line1}</span>
          <span className={`${frame.line2} ${mobile.line2}`}>{line2}</span>
        </h1>
      </div>
    </section>
  );
}

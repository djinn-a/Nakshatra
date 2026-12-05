import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { ABOUT_DEFAULT_CONFIG, type AboutConfig } from "../../schema";
import { GROUP_INTRO_LEAD, GROUP_STATS } from "./data";
import layout from "./styles/intro-layout.module.css";
import mobile from "./styles/intro-mobile.module.css";

export function GroupStatsEditorialAbout({ config, theme, resolvedTokens }: SectionRendererProps<AboutConfig>) {
  const cfg = { ...ABOUT_DEFAULT_CONFIG, ...config };
  const lead = cfg.supportingText || GROUP_INTRO_LEAD;

  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg, "--ns-muted": resolvedTokens.mutedFg,
    "--ns-card": resolvedTokens.cardBg, "--ns-border": resolvedTokens.border,
    "--ns-accent": resolvedTokens.accentBg, "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section className={`${layout.section} ${mobile.section}`} style={cssVars} aria-label="Group Overview">
      <div className={`${layout.inner} ${mobile.inner}`}>
        <div className={`${layout.copy} ${mobile.copy}`}>
          <h2 className={`${layout.title} ${mobile.title}`}>
            One Group. <span>Limitless</span> Growth.
          </h2>
          <p className={`${layout.lead} ${mobile.lead}`}>{lead}</p>
        </div>
        <dl className={`${layout.stats} ${mobile.stats}`}>
          {GROUP_STATS.map((s) => (
            <div key={s.value + s.labelTop} className={`${layout.stat} ${mobile.stat}`}>
              <dt>{s.labelTop} <br className={`${layout.mobileBreak} ${mobile.mobileBreak}`} />{s.labelBottom}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

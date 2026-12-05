"use client";
import { useId, useState, type CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { INDUSTRIES_DEFAULT_CONFIG, type IndustriesConfig } from "../../schema";
import { STRIP_BUSINESSES } from "./data";
import { BusinessPanel } from "./components/business-panel";
import { BusinessStrip } from "./components/business-strip";
import sec from "./styles/section.module.css";
import mobile from "./styles/mobile.module.css";

export function VerticalStripAccordionIndustries({ config, theme, resolvedTokens }: SectionRendererProps<IndustriesConfig>) {
  const _cfg = { ...INDUSTRIES_DEFAULT_CONFIG, ...config };
  const [active, setActive] = useState(STRIP_BUSINESSES.length - 1);
  const uid = useId();

  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg, "--ns-muted": resolvedTokens.mutedFg,
    "--ns-card": resolvedTokens.cardBg, "--ns-border": resolvedTokens.border,
    "--ns-accent": resolvedTokens.accentBg, "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section className={`${sec.section} ${mobile.section}`} style={cssVars} aria-label={_cfg.eyebrow || "Six Businesses"}>
      <h2 className={`${sec.title} ${mobile.title}`}>
        <span><em>Six</em> <em>Businesses</em>.</span>
        <span>One Standard.</span>
      </h2>
      <ul className={`${sec.row} ${mobile.row}`}>
        {STRIP_BUSINESSES.map((b, i) => {
          const isActive = i === active;
          const panelId = `${uid}-${b.id}`;
          return (
            <li key={b.id} className={`${sec.item} ${mobile.item}`} data-active={isActive} onMouseEnter={() => setActive(i)}>
              <BusinessStrip item={b} isActive={isActive} panelId={panelId} onSelect={() => setActive(i)} />
              <BusinessPanel item={b} panelId={panelId} isActive={isActive} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

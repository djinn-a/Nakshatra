import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { INDUSTRIES_DEFAULT_CONFIG, type IndustriesConfig } from "../../schema";
import { TALL_SECTOR_CARDS } from "./data";
import cards from "./styles/cards.module.css";
import mobile from "./styles/mobile.module.css";

export function TallSectorCardsIndustries({ config, theme, resolvedTokens }: SectionRendererProps<IndustriesConfig>) {
  const _cfg = { ...INDUSTRIES_DEFAULT_CONFIG, ...config };

  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg, "--ns-border": resolvedTokens.border,
    "--ns-accent": resolvedTokens.accentBg, "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section className={`${cards.section} ${mobile.section}`} style={cssVars} aria-label={_cfg.eyebrow || "Sectors"}>
      <h2 className={`${cards.title} ${mobile.title}`}>
        <span className={cards.titleLead}><em>Six</em> <em>Businesses</em>.</span>
        <span>One Standard.</span>
      </h2>
      <ul className={`${cards.row} ${mobile.row}`}>
        {TALL_SECTOR_CARDS.map((item) => (
          <li key={item.id} className={`${cards.card} ${mobile.card}`}>
            <img src={item.image} alt={item.label} />
            <span className={cards.shade} aria-hidden="true" />
            <span className={`${cards.label} ${mobile.label}`}>{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

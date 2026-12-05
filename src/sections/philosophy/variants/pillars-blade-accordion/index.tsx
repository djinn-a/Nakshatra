"use client";
import { useState, type CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../schema";
import { PillarBlade } from "./components/pillar-blade";
import { PILLAR_BLADES } from "./data";
import blades from "./styles/blades.module.css";
import mobile from "./styles/mobile.module.css";

export function PillarsBladeAccordionPhilosophy({ config, theme, resolvedTokens }: SectionRendererProps<PhilosophyConfig>) {
  const _cfg = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const [activeId, setActiveId] = useState(PILLAR_BLADES[0].id);

  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg,
    "--ns-accent": resolvedTokens.accentBg,
    "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section className={`${blades.container} ${mobile.container}`} style={cssVars} aria-label={_cfg.badgeLabel || "Our Pillars"}>
      {PILLAR_BLADES.map((item) => (
        <PillarBlade key={item.id} item={item} isActive={activeId === item.id} onSelect={() => setActiveId(item.id)} />
      ))}
    </section>
  );
}

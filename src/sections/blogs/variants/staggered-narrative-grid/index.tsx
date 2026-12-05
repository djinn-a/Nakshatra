import type { CSSProperties } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { SectionRendererProps } from "@/types";
import { BLOGS_DEFAULT_CONFIG, type BlogsConfig } from "../../schema";
import { NarrativeCard } from "./components/narrative-card";
import { NARRATIVE_INTRO, NARRATIVE_ITEMS } from "./data";
import grid from "./styles/grid.module.css";
import head from "./styles/header.module.css";
import mobile from "./styles/mobile.module.css";

export function StaggeredNarrativeGridBlogs({ config, theme, resolvedTokens }: SectionRendererProps<BlogsConfig>) {
  const _cfg = { ...BLOGS_DEFAULT_CONFIG, ...config };
  const columns = [[NARRATIVE_ITEMS[0], NARRATIVE_ITEMS[2]], [NARRATIVE_ITEMS[1], NARRATIVE_ITEMS[3]]];
  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg, "--ns-muted": resolvedTokens.mutedFg,
    "--ns-card": resolvedTokens.cardBg, "--ns-border": resolvedTokens.border,
    "--ns-accent": resolvedTokens.accentBg, "--ns-accent-fg": resolvedTokens.accentFg,
    "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section className={`${head.section} ${mobile.section}`} style={cssVars} aria-label={_cfg.heading || "News and Insights"}>
      <div className={`${head.head} ${mobile.head}`}>
        <h2 className={`${head.title} ${mobile.title}`}>
          <span className={`${head.titleMain} ${mobile.titleMain}`}>News</span>
          <em>&amp; Insights</em>
        </h2>
        <div className={`${head.side} ${mobile.side}`}>
          <p>{NARRATIVE_INTRO}</p>
          <Link href="#insights" className={head.pill}>
            <span className={head.pillKnob} aria-hidden="true"><ChevronRight className={head.pillIcon} /></span>
            <span>View All</span>
          </Link>
        </div>
      </div>
      <div className={`${grid.grid} ${mobile.grid}`}>
        {columns.map((col, ci) => (
          <div key={ci} className={`${grid.column} ${mobile.column}`}>
            {col.map((item, ri) => (
              <div key={item.id} className={`${grid.cell} ${mobile.cell}`} style={{ order: ri * 2 + ci }}>
                <NarrativeCard item={item} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

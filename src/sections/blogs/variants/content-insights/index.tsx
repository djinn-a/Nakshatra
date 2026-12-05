// Single responsibility: ContentInsights blogs variant (Featured + Topic Reorder + 4-Card Rail).
import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import type { BlogsConfig } from "../../schema";
import { FeaturedInsightCard } from "./components/featured-insight-card";
import { InsightsInteractive } from "./components/insights-interactive";
import { resolveInsightsData } from "./constants/insights-data";
import styles from "./styles/insights-rail.module.css";

export function ContentInsightsBlogs({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<BlogsConfig>>) {
  const data = resolveInsightsData(config);
  const cssVars = {
    "--ci-bg": resolvedTokens.bg,
    "--ci-fg": resolvedTokens.fg,
    "--ci-muted": resolvedTokens.mutedFg,
    "--ci-card-bg": resolvedTokens.cardBg,
    "--ci-accent": resolvedTokens.accentBg,
    "--ci-accent-fg": resolvedTokens.accentFg,
    "--ci-border": resolvedTokens.border,
    "--ci-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="content-insights" className={styles.section} style={cssVars}>
      <div className={styles.container}>
        <h2 className={styles.eyebrow}>{data.eyebrow}</h2>
        <FeaturedInsightCard featured={data.featured} />
        <InsightsInteractive
          topicEyebrow={data.topicEyebrow}
          topics={data.topics}
          cards={data.cards}
        />
      </div>
    </section>
  );
}

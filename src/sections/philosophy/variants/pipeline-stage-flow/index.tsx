// Single responsibility: Pipeline Stage Flow Philosophy variant shell.
import type { SectionRendererProps } from "@/types";
import type { PhilosophyConfig } from "../../schema";
import { PipelineStageCard } from "./components/pipeline-stage-card";
import { resolvePipelineFlowData } from "./constants/pipeline-data";
import { resolvePipelineThemeVars } from "./constants/pipeline-theme";
import styles from "./styles/pipeline-shell.module.css";

export function PipelineStageFlowPhilosophy({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<PhilosophyConfig>>) {
  const data = resolvePipelineFlowData(config);
  const themeVars = resolvePipelineThemeVars(theme, resolvedTokens);

  return (
    <section id="pipeline-stage-flow" aria-label={data.title} style={themeVars} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <p className={styles.eyebrow}>{data.eyebrow}</p>
            <h2 className={styles.title}>{data.title}</h2>
          </div>
          <div className={styles.headerRight}>
            <p className={styles.desc}>{data.description}</p>
          </div>
        </div>
        <div className={styles.board}>
          <div className={styles.flowBar}>
            <span className={styles.flowLeft}>{data.flowHeaderLeft}</span>
            <span className={styles.flowRight}>{data.flowHeaderRight}</span>
          </div>
          <div className={styles.stages}>
            {data.cards.map((card) => (
              <PipelineStageCard key={card.id} card={card} />
            ))}
          </div>
          <div className={styles.legend}>
            <div className={styles.legendLeft}>
              <span className={styles.legendDot} aria-hidden="true" />
              <span>{data.footerLeft}</span>
            </div>
            <span>{data.footerRight}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

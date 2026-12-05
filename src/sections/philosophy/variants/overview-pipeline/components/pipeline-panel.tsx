// Single responsibility: Render the 5-card pipeline container with metadata & status bars.
import type { OverviewPipelineData } from "../constants/pipeline-data";
import cardsCss from "../styles/pipeline-cards.module.css";
import shellCss from "../styles/pipeline-shell.module.css";

interface PipelinePanelProps {
  data: OverviewPipelineData;
}

export function PipelinePanel({ data }: Readonly<PipelinePanelProps>) {
  return (
    <div className={shellCss.panel}>
      <div className={shellCss.topBar}>
        <span className={shellCss.metaLabel}>{data.sectionTitle}</span>
        <span className={shellCss.tagPill}>{data.sectionTag}</span>
      </div>

      <div className={cardsCss.cardGrid}>
        {data.cards.map((card) => (
          <article key={card.stepNumber} className={cardsCss.card}>
            <div className={cardsCss.cardTop}>
              <span className={cardsCss.stepNum}>{card.stepNumber}</span>
              <span className={cardsCss.dot} aria-hidden="true" />
            </div>
            <h3 className={cardsCss.cardTitle}>{card.title}</h3>
            <p className={cardsCss.cardDesc}>{card.description}</p>
          </article>
        ))}
      </div>

      <div className={cardsCss.footerBar}>
        <span className={cardsCss.footerText}>{data.footerText}</span>
        <span className={cardsCss.footerHighlight}>{data.footerHighlight}</span>
      </div>
    </div>
  );
}

// Single responsibility: Render the 4 elevated stacked defense layer cards.
import type { StackedLayersData } from "../constants/layers-data";
import cardsCss from "../styles/layers-cards.module.css";
import layoutCss from "../styles/layers-layout.module.css";

interface LayersPanelProps {
  data: StackedLayersData;
}

export function LayersPanel({ data }: Readonly<LayersPanelProps>) {
  return (
    <div className={layoutCss.panel}>
      <div className={layoutCss.panelHeader}>
        <span className={layoutCss.panelEyebrow}>{data.panelEyebrow}</span>
        <span className={layoutCss.statusPill}>{data.statusText}</span>
      </div>

      <div className={cardsCss.stack}>
        {data.cards.map((card) => (
          <article key={card.stepNumber} className={cardsCss.card}>
            <span className={cardsCss.tag}>{card.stepNumber}</span>
            <h3 className={cardsCss.cardTitle}>{card.title}</h3>
            <p className={cardsCss.cardDesc}>{card.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

// Single responsibility: Render the 2x2 Assurance Loop cards and closed-loop footer bar.
import type { AssuranceLoopData } from "../constants/loop-data";
import gridCss from "../styles/loop-grid.module.css";
import layoutCss from "../styles/loop-layout.module.css";

interface LoopPanelProps {
  data: AssuranceLoopData;
}

export function LoopPanel({ data }: Readonly<LoopPanelProps>) {
  return (
    <div className={layoutCss.panel}>
      <div className={layoutCss.panelHeader}>
        <span className={layoutCss.panelEyebrow}>{data.panelEyebrow}</span>
        <span className={layoutCss.statusPill}>{data.statusText}</span>
      </div>

      <div className={gridCss.gridWrap}>
        <div className={gridCss.grid}>
          {data.cards.map((card) => (
            <article key={card.stepNumber} className={gridCss.card}>
              <span className={gridCss.stepNum}>{card.stepNumber}</span>
              <h3 className={gridCss.cardTitle}>{card.title}</h3>
              <p className={gridCss.cardDesc}>{card.description}</p>
            </article>
          ))}
        </div>

        <div className={gridCss.loopFooter}>
          <div className={gridCss.loopBadge}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21.5 2v6h-6M2.13 15.57a10 10 0 1 0 3.39-10.23L2.5 8" />
              <path d="M2.5 22v-6h6M21.87 8.43a10 10 0 1 0-3.39 10.23L21.5 16" />
            </svg>
            <span className={gridCss.loopText}>{data.footerBadge}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

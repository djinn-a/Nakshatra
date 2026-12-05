// Single responsibility: Render the 3-tier vertical access flowchart diagram.
import type { AccessFlowchartData, FlowchartNode } from "../constants/flowchart-data";
import layoutCss from "../styles/flowchart-layout.module.css";
import tierCss from "../styles/flowchart-tiers.module.css";

function FlowArrow() {
  return (
    <div className={tierCss.arrowWrap} aria-hidden="true">
      <svg width="16" height="32" viewBox="0 0 16 32" fill="none">
        <path d="M8 0L8 31M8 31L2 25M8 31L14 25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function NodeCard({ node, extraClass = "" }: Readonly<{ node: FlowchartNode; extraClass?: string }>) {
  return (
    <article className={`${tierCss.nodeCard} ${extraClass}`}>
      <span className={tierCss.tag}>{node.stepNumber}</span>
      <h3 className={tierCss.nodeTitle}>{node.title}</h3>
      <p className={tierCss.nodeDesc}>{node.description}</p>
    </article>
  );
}

export function FlowchartPanel({ data }: Readonly<{ data: AccessFlowchartData }>) {
  return (
    <div className={layoutCss.panel}>
      <div className={layoutCss.panelHeader}>
        <span className={layoutCss.panelEyebrow}>{data.panelEyebrow}</span>
        <span className={layoutCss.statusPill}>{data.statusText}</span>
      </div>

      <div className={tierCss.flow}>
        <div className={tierCss.sourceGrid}>
          {data.sources.map((src) => <NodeCard key={src.stepNumber} node={src} />)}
        </div>
        <FlowArrow />
        <div className={tierCss.tierWrap}><NodeCard node={data.hub} extraClass={tierCss.hubCard} /></div>
        <FlowArrow />
        <div className={tierCss.tierWrap}><NodeCard node={data.outcome} extraClass={tierCss.outcomeCard} /></div>
      </div>
    </div>
  );
}

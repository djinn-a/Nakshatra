// Single responsibility: Right numbered-steps pale panel with downward SVG arrows.
import { Fragment } from "react";
import type { PostureStepsData } from "../constants/posture-data";
import styles from "../styles/posture-panel.module.css";

interface PostureStepsPanelProps {
  data: PostureStepsData;
}

export function PostureStepsPanel({ data }: Readonly<PostureStepsPanelProps>) {
  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <span className={styles.panelEyebrow}>{data.panelEyebrow}</span>
        <span className={styles.statusPill}>{data.statusText}</span>
      </div>

      <div className={styles.stack}>
        {data.cards.map((card, index) => {
          const isLongLabel = card.stepNumber.length > 3;
          const showArrow =
            index < data.cards.length - 1 &&
            !data.cards[index + 1]?.stepNumber.includes("OUTCOME");
          return (
            <Fragment key={`${card.title}-${index}`}>
              <article className={`${styles.card} ${isLongLabel ? styles.cardStacked : styles.cardRow}`}>
                {!isLongLabel && <div className={styles.numBox}>{card.stepNumber}</div>}
                <div className={styles.cardBody}>
                  {isLongLabel && <span className={styles.longLabel}>{card.stepNumber}</span>}
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  <p className={styles.cardDesc}>{card.description}</p>
                </div>
              </article>
              {showArrow && (
                <div className={styles.arrowWrap} aria-hidden="true">
                  <svg width="14" height="24" viewBox="0 0 14 24" fill="none">
                    <path d="M7 0L7 23M7 23L1 17M7 23L13 17" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

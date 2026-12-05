// Single responsibility: Pale-accent flow panel with vertical arrows or 2x2 grid.
import type { QualificationStep } from "../constants/qualification-data";
import { QualificationFlowCard } from "./qualification-flow-card";
import styles from "../styles/qualification-cards.module.css";

interface QualificationFlowPanelProps {
  eyebrowLeft: string;
  eyebrowRight: string;
  isGrid?: boolean;
  steps: QualificationStep[];
}

export function QualificationFlowPanel({
  eyebrowLeft,
  eyebrowRight,
  isGrid,
  steps,
}: Readonly<QualificationFlowPanelProps>) {
  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <span className={styles.eyebrowLeft}>{eyebrowLeft}</span>
        <span className={styles.eyebrowRight}>{eyebrowRight}</span>
      </div>
      <div className={isGrid ? styles.gridWrap : styles.stackWrap}>
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;
          return (
            <div key={step.id} className={styles.stepNode}>
              <QualificationFlowCard step={step} isGrid={isGrid} />
              {!isGrid && !isLast && (
                <div className={styles.arrow} aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1V11M6 11L2 7M6 11L10 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

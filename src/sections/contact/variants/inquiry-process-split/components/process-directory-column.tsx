// Single responsibility: Right 7/12 column with What Happens Next card & 2x2 contact directory grid.
import {
  DIRECTORY_CARDS,
  DIRECTORY_HEADER,
  PROCESS_STEPS,
  PROCESS_TITLE,
} from "../constants/inquiry-directory-data";
import styles from "../styles/inquiry-directory.module.css";
import { DirectoryCard } from "./directory-card";

export function ProcessDirectoryColumn() {
  return (
    <>
      <div className={styles.processCard}>
        <h3 className={styles.processTitle}>{PROCESS_TITLE}</h3>
        <hr className={styles.processHr} />
        <div className={styles.steps}>
          {PROCESS_STEPS.map((step) => (
            <div key={step.id}>
              <h4 className={styles.stepTitle}>
                {step.number}. {step.title}
              </h4>
              <p className={styles.stepDesc}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.dirHeader}>
        <h3 className={styles.dirTitle}>{DIRECTORY_HEADER.title}</h3>
        <p className={styles.dirSub}>{DIRECTORY_HEADER.subtitle}</p>
      </div>

      <div className={styles.grid}>
        {DIRECTORY_CARDS.map((card) => (
          <DirectoryCard key={card.id} card={card} />
        ))}
      </div>
    </>
  );
}

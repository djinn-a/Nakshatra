"use client";
// Single responsibility: Multi-select Area of Interest pill buttons for Inquiry & Process Split.
import { INTERESTS_LIST } from "../constants/inquiry-form-data";
import styles from "../styles/inquiry-controls.module.css";

interface InterestPillsProps {
  title: string;
  selected: readonly string[];
  onToggle: (interest: string) => void;
}

export function InterestPills({
  title,
  selected,
  onToggle,
}: Readonly<InterestPillsProps>) {
  return (
    <div className={styles.blockPad}>
      <p className={styles.sectionLabel}>
        {title}
        <span className={styles.req}>*</span>
      </p>
      <div className={styles.pills}>
        {INTERESTS_LIST.map((item) => {
          const isSelected = selected.includes(item);
          return (
            <button
              key={item}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onToggle(item)}
              className={`${styles.pill} ${isSelected ? styles.pillSelected : ""}`}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}

"use client";
// Single responsibility: Accessible FAQ accordion card with CSS grid-template-rows expand & 180deg chevron.

import { useId } from "react";
import type { SplitFaqItemData } from "../constants/split-faq-defaults";
import styles from "../styles/split-faq-accordion.module.css";

interface Props {
  item: SplitFaqItemData;
  isOpen: boolean;
  onToggle: () => void;
}

export function SplitFaqItem({ item, isOpen, onToggle }: Readonly<Props>) {
  const uid = useId();
  const buttonId = `faq-btn-${uid}`;
  const panelId = `faq-panel-${uid}`;

  return (
    <div className={styles.card}>
      <button type="button" id={buttonId} aria-expanded={isOpen} aria-controls={panelId} onClick={onToggle} className={styles.trigger}>
        <span className={styles.question}>{item.question}</span>
        <span className={`${styles.chevronWrap} ${isOpen ? styles.chevronOpen : ""}`.trim()} aria-hidden="true">
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
            <path d="M1 1.25 7 6.75 13 1.25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      <div id={panelId} role="region" aria-labelledby={buttonId} className={`${styles.panel} ${isOpen ? styles.panelOpen : ""}`.trim()}>
        <div className={styles.panelInner}>
          <p className={styles.answer}>{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import type { RecognitionItem } from "../data";
import styles from "../styles/recognition-card.module.css";

export function RecognitionCard({ item }: { item: RecognitionItem }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className={styles.card}>
      <div className={styles.mediaBox}>
        <img src={item.image} alt={item.title} className={styles.img} />
      </div>
      <div className={styles.body}>
        <span className={styles.category}>{item.category}</span>
        <h3 className={styles.titleWrap}>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            title={expanded ? "Click to collapse" : "Click to expand"}
            className={`${styles.titleBtn} ${expanded ? "" : styles.clamped}`}
          >
            {item.title}
          </button>
        </h3>
        <p className={styles.desc}>{item.desc}</p>
      </div>
    </article>
  );
}

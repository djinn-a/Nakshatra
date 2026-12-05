"use client";

import { useState } from "react";
import { ArrowRight, Check, Play } from "lucide-react";
import type { VideoTestimonialItem } from "../data";
import styles from "../styles/testimonial-card.module.css";

export function TestimonialCard({ item }: { item: VideoTestimonialItem }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className={styles.card}>
      <div className={styles.mediaWrap}>
        <img src={item.image} alt={item.name} className={styles.img} />
        <div className={styles.playWrap}>
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className={styles.playBtn}
            aria-label={playing ? `Pause testimonial from ${item.name}` : `Play testimonial from ${item.name}`}
          >
            {playing ? <Check className={styles.playIcon} /> : <Play className={styles.playIcon} fill="currentColor" />}
          </button>
        </div>
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.meta}>{item.role}</p>
        <p className={styles.company}>{item.company}</p>
        <p className={styles.quote}>{item.quote}</p>
        <a href={item.href} className={styles.watchLink}>
          {playing ? "Playing story" : "Watch testimonial"} <ArrowRight aria-hidden className={styles.arrow} />
        </a>
      </div>
    </article>
  );
}

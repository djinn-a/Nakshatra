// Single responsibility: Dark-mode native SVG mobile bottom wave & dark-navy pebble card backdrop.
"use client";

import { useId } from "react";
import styles from "../styles/pebble-info-card.module.css";

export function DarkMobilePebbleBg() {
  const uid = useId().replace(/:/g, "");
  const gradA = `sp-ma-${uid}`;
  const gradB = `sp-mb-${uid}`;
  const shadow = `sp-ms-${uid}`;

  return (
    <svg viewBox="0 0 390 415" preserveAspectRatio="none" className={styles.mobilePebbleImg}>
      <defs>
        <linearGradient id={gradA} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D4ED8" /><stop offset="100%" stopColor="#004AAD" />
        </linearGradient>
        <linearGradient id={gradB} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" /><stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <filter id={shadow} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#020617" floodOpacity="0.65" />
        </filter>
      </defs>
      <path fill={`url(#${gradA})`} d="M0 365C55 315 145 255 245 205C315 170 358 145 390 148V415H0Z" />
      <path fill={`url(#${gradB})`} opacity="0.88" d="M0 395C75 355 185 320 275 265C330 232 365 210 390 215V415H0Z" />
      <path fill="#0F1E38" stroke="rgba(56,189,248,0.28)" strokeWidth="1.5" filter={`url(#${shadow})`} d="M95 28C195 16 332 106 342 204C352 302 228 352 122 342C34 334 16 246 28 144C38 66 48 34 95 28Z" />
    </svg>
  );
}

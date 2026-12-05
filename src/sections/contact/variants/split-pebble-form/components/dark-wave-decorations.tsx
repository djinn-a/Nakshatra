// Single responsibility: Dark-mode native SVG waves & dark-navy pebble backdrop (desktop + mobile top).
"use client";

import { useId } from "react";
import styles from "../styles/split-pebble-layout.module.css";

export function DarkWaveDecorations() {
  const uid = useId().replace(/:/g, "");
  const gA = `sp-ga-${uid}`, gB = `sp-gb-${uid}`, sh = `sp-sh-${uid}`;
  const mA = `sp-ma-${uid}`, mB = `sp-mb-${uid}`;

  return (
    <>
      <div className={styles.desktopBg} aria-hidden="true">
        <svg viewBox="0 0 1440 772" preserveAspectRatio="none" className={styles.desktopBgImg}>
          <defs>
            <linearGradient id={gA} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#1D4ED8" /><stop offset="100%" stopColor="#004AAD" /></linearGradient>
            <linearGradient id={gB} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#3B82F6" /><stop offset="100%" stopColor="#1D4ED8" /></linearGradient>
            <filter id={sh} x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="20" floodColor="#020617" floodOpacity="0.6" /></filter>
          </defs>
          <path fill={`url(#${gA})`} d="M645 0H1440V772H1035C955 680 965 570 910 470C855 370 760 290 715 190C680 110 660 45 645 0Z" />
          <path fill={`url(#${gB})`} opacity="0.88" d="M845 0H1440V772H1165C1105 640 1135 505 1065 395C1000 295 885 215 855 105C848 65 846 28 845 0Z" />
          <path fill="#004AAD" opacity="0.72" d="M1085 0H1440V772H1260C1215 650 1295 540 1235 425C1180 320 1125 220 1098 115C1090 65 1087 25 1085 0Z" />
          <path fill="#0F1E38" stroke="rgba(56,189,248,0.28)" strokeWidth="1.5" filter={`url(#${sh})`} d="M905 145C1015 130 1185 235 1205 365C1225 495 1075 620 945 630C815 640 765 510 785 355C800 225 825 155 905 145Z" />
        </svg>
      </div>
      <div className={styles.mobileTopSlice} aria-hidden="true">
        <svg viewBox="0 0 390 186" preserveAspectRatio="none" className={styles.mobileBgImg}>
          <defs>
            <linearGradient id={mA} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#1D4ED8" /><stop offset="100%" stopColor="#004AAD" /></linearGradient>
            <linearGradient id={mB} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#3B82F6" /><stop offset="100%" stopColor="#1D4ED8" /></linearGradient>
          </defs>
          <path fill={`url(#${mA})`} d="M115 0H390V168C345 178 300 164 278 122C258 84 225 45 175 46C140 47 125 22 115 0Z" />
          <path fill={`url(#${mB})`} opacity="0.85" d="M185 0H390V135C355 142 322 126 306 90C292 58 265 25 225 26C202 27 192 12 185 0Z" />
        </svg>
      </div>
    </>
  );
}

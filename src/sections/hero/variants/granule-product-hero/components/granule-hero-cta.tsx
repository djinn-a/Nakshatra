"use client";
// Single responsibility: Interactive slingshot droplet CTA button for GranuleProductHero.
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "../styles/granule-hero-slingshot.module.css";
import { GranuleHeroCtaIcon } from "./granule-hero-cta-icon";

interface Props {
  readonly label: string;
  readonly href: string;
}

export function GranuleHeroCta({ label, href }: Readonly<Props>) {
  const btnRef = useRef<HTMLAnchorElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const handleClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) e.preventDefault();
    const btn = btnRef.current;
    const lbl = labelRef.current;
    const icn = iconRef.current;
    if (btn && lbl && icn) {
      const padRight = Math.max(8, btn.offsetWidth - (icn.offsetLeft + icn.offsetWidth));
      btn.style.setProperty("--pull-back-x", `${Math.max(0, icn.offsetLeft - padRight)}px`);
      btn.style.setProperty("--center-label-x", `${(btn.offsetWidth - lbl.offsetWidth) / 2 - lbl.offsetLeft}px`);
    }
    setIsActive(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { setIsActive(false); timerRef.current = null; }, 1600);
  }, [href]);

  return (
    <a ref={btnRef} href={href} onClick={handleClick} className={styles.button}>
      <span ref={labelRef} className={`${styles.labelTrack} ${isActive ? styles.labelTrackActive : ""}`.trim()}>
        {label}
      </span>
      <GranuleHeroCtaIcon isActive={isActive} iconRef={iconRef} />
    </a>
  );
}

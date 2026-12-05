"use client";
// Single responsibility: Hero-white 1.45s slingshot-launch CTA button (--droplet-color: #003b8a).

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import styles from "../styles/hero-slingshot.module.css";
import anim from "../styles/hero-slingshot-keyframes.module.css";
import { HeroWhiteSlingshotIcon } from "./hero-white-slingshot-icon";

interface Props {
  href: string;
  children: ReactNode;
}

export function HeroWhiteSlingshotButton({ href, children }: Readonly<Props>) {
  const btnRef = useRef<HTMLAnchorElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const handleClick = useCallback((e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const btn = btnRef.current;
    const lbl = labelRef.current;
    const ico = iconRef.current;
    if (btn && lbl && ico) {
      const padR = Math.max(8, btn.offsetWidth - (ico.offsetLeft + ico.offsetWidth));
      btn.style.setProperty("--pull-back-x", `${Math.max(0, ico.offsetLeft - padR)}px`);
      btn.style.setProperty("--center-label-x", `${(btn.offsetWidth - lbl.offsetWidth) / 2 - lbl.offsetLeft}px`);
    }
    setIsActive(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { setIsActive(false); timerRef.current = null; }, 1600);
  }, []);

  return (
    <a ref={btnRef} href={href} onClick={handleClick} className={styles.button}>
      <span ref={labelRef} className={`${styles.labelTrack} ${isActive ? anim.labelTrackActive : ""}`.trim()}>
        {children}
      </span>
      <HeroWhiteSlingshotIcon isActive={isActive} iconRef={iconRef} />
    </a>
  );
}

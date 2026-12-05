"use client";
// Single responsibility: Interactive 1.45s slingshot-launch CTA button for SplitCardAccordionFaq.

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "../styles/faq-slingshot.module.css";
import { FaqSlingshotIcon } from "./faq-slingshot-icon";

interface Props {
  href?: string;
  children: ReactNode;
}

export function FaqSlingshotButton({ children }: Readonly<Props>) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const triggerAnimation = useCallback(() => {
    const btn = btnRef.current;
    const lbl = labelRef.current;
    const ico = iconRef.current;
    if (btn && lbl && ico) {
      const padR = Math.max(8, btn.offsetWidth - (ico.offsetLeft + ico.offsetWidth));
      btn.style.setProperty("--pull-back-x", `${Math.max(0, ico.offsetLeft - padR)}px`);
      btn.style.setProperty("--center-label-x", `${(btn.offsetWidth - lbl.offsetWidth) / 2 - lbl.offsetLeft}px`);
    }
    setIsActive(false);
    window.requestAnimationFrame(() => setIsActive(true));
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { setIsActive(false); timerRef.current = null; }, 1600);
  }, []);

  return (
    <button ref={btnRef} type="button" onClick={triggerAnimation} className={styles.button}>
      <span ref={labelRef} className={`${styles.labelTrack} ${isActive ? styles.labelTrackActive : ""}`.trim()}>
        {children}
      </span>
      <FaqSlingshotIcon isActive={isActive} iconRef={iconRef} />
    </button>
  );
}

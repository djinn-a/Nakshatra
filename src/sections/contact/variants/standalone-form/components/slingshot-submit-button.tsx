// Single responsibility: Leaf-shaped submit CTA with dynamic 1.45s Slingshot launch animation.
"use client";

import { useEffect, useRef, useState } from "react";
import { ANIMATION_RESET_BUFFER_MS, SEQUENCE_DURATION_MS } from "../constants/slingshot.constants";
import styles from "../styles/slingshot-cta.module.css";
import { SlingshotDropletIcon } from "./slingshot-droplet-icon";

interface SlingshotSubmitButtonProps {
  label: string;
  iconSrc: string;
}

export function SlingshotSubmitButton({ label, iconSrc }: Readonly<SlingshotSubmitButtonProps>) {
  const [isActive, setIsActive] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => { if (timerRef.current) window.clearTimeout(timerRef.current); }, []);

  function triggerLaunch() {
    if (isActive) return;
    const btn = btnRef.current;
    const lbl = labelRef.current;
    const icn = iconRef.current;
    if (btn && lbl && icn) {
      const b = btn.getBoundingClientRect();
      const l = lbl.getBoundingClientRect();
      const i = icn.getBoundingClientRect();
      btn.style.setProperty("--pull-back-x", `${Math.max(40, Math.round(i.left - b.left - 8))}px`);
      btn.style.setProperty("--center-label-x", `${Math.round((b.width - l.width) / 2 - (l.left - b.left))}px`);
    }
    setIsActive(true);
    timerRef.current = window.setTimeout(() => setIsActive(false), SEQUENCE_DURATION_MS + ANIMATION_RESET_BUFFER_MS);
  }

  return (
    <button ref={btnRef} type="submit" aria-label={label} onClick={triggerLaunch} className={styles.button}>
      <span ref={labelRef} className={`${styles.labelTrack} ${isActive ? styles.labelTrackActive : ""}`.trim()}>
        {label}
      </span>
      <SlingshotDropletIcon src={iconSrc} isActive={isActive} iconRef={iconRef} />
    </button>
  );
}


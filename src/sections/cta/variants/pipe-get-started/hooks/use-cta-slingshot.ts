"use client";
// Single responsibility: Dynamic offset measurement and 1.45s sequence controller for Get Started Slingshot CTA.
import { useCallback, useEffect, useRef, useState } from "react";
import { ANIMATION_RESET_BUFFER_MS, SEQUENCE_DURATION } from "../constants/cta-slingshot.constants";

export function useCtaSlingshot() {
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => () => { if (timeoutRef.current !== null) clearTimeout(timeoutRef.current); }, []);

  const measureOffsets = useCallback(() => {
    const btnEl = containerRef.current;
    const labelEl = labelRef.current;
    const iconEl = iconRef.current;
    if (!btnEl || !labelEl || !iconEl) return;

    const btnWidth = btnEl.offsetWidth;
    const padRight = Math.max(8, btnWidth - (iconEl.offsetLeft + iconEl.offsetWidth));
    const pullBackX = Math.max(0, iconEl.offsetLeft - padRight);
    const centerLabelX = (btnWidth - labelEl.offsetWidth) / 2 - labelEl.offsetLeft;

    btnEl.style.setProperty("--pull-back-x", `${pullBackX}px`);
    btnEl.style.setProperty("--center-label-x", `${centerLabelX}px`);
  }, []);

  const triggerAnimation = useCallback(() => {
    measureOffsets();
    setIsActive(true);
    if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsActive(false);
      timeoutRef.current = null;
    }, SEQUENCE_DURATION * 1000 + ANIMATION_RESET_BUFFER_MS);
  }, [measureOffsets]);

  return { containerRef, labelRef, iconRef, isActive, triggerAnimation };
}

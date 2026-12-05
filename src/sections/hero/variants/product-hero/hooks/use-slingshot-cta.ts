// Single responsibility: Dynamic offset measurement and 1.45s sequence controller for Product Hero CTA.
"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { ANIMATION_RESET_BUFFER_MS, SEQUENCE_DURATION } from "../constants/slingshot.constants";

export function useSlingshotCta() {
  const containerRef = useRef<HTMLAnchorElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => () => {
    if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
  }, []);

  const measureOffsets = useCallback(() => {
    const btnEl = containerRef.current;
    const labelEl = labelRef.current;
    const iconEl = iconRef.current;
    if (!btnEl || !labelEl || !iconEl) return;

    const btnWidth = btnEl.offsetWidth;
    const padRight = Math.max(8, btnWidth - (iconEl.offsetLeft + iconEl.offsetWidth));
    const nextPullBackX = Math.max(0, iconEl.offsetLeft - padRight);
    const nextCenterLabelX = (btnWidth - labelEl.offsetWidth) / 2 - labelEl.offsetLeft;

    btnEl.style.setProperty("--pull-back-x", `${nextPullBackX}px`);
    btnEl.style.setProperty("--center-label-x", `${nextCenterLabelX}px`);
  }, []);

  const handleClick = useCallback((e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    measureOffsets();
    setIsActive(true);
    if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsActive(false);
      timeoutRef.current = null;
    }, SEQUENCE_DURATION * 1000 + ANIMATION_RESET_BUFFER_MS);
  }, [measureOffsets]);

  return { containerRef, labelRef, iconRef, isActive, handleClick };
}

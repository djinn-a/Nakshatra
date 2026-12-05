"use client";
// Single responsibility: Slingshot CTA animation state, SMIL trigger, offset measurement & preview-safe navigation.

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { ANIMATION_RESET_BUFFER_MS, CIRCLE_PATH, DROPLET_PATH, LINK_NAVIGATION_DELAY_MS, SEQUENCE_DURATION_MS } from "../constants/slingshot-paths";

export function useSlingshotCta(href: string) {
  const router = useRouter();
  const containerRef = useRef<HTMLAnchorElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);
  const animateRef = useRef<SVGAnimateElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    if (navTimer.current) clearTimeout(navTimer.current);
  }, []);
  useEffect(() => {
    if (!isActive) { pathRef.current?.setAttribute("d", CIRCLE_PATH); return; }
    try { animateRef.current?.beginElement(); } catch { pathRef.current?.setAttribute("d", DROPLET_PATH); }
  }, [isActive]);

  const measureOffsets = useCallback(() => {
    const [btn, label, icon] = [containerRef.current, labelRef.current, iconRef.current];
    if (!btn || !label || !icon) return;
    const padRight = Math.max(8, btn.offsetWidth - (icon.offsetLeft + icon.offsetWidth));
    btn.style.setProperty("--pull-back-x", `${Math.max(0, icon.offsetLeft - padRight)}px`);
    btn.style.setProperty("--center-label-x", `${(btn.offsetWidth - label.offsetWidth) / 2 - label.offsetLeft}px`);
  }, []);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (navTimer.current) return;
    measureOffsets();
    setIsActive(true);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => { setIsActive(false); resetTimer.current = null; }, SEQUENCE_DURATION_MS + ANIMATION_RESET_BUFFER_MS);
    if (!href.startsWith("#")) navTimer.current = setTimeout(() => { navTimer.current = null; router.push(href); }, LINK_NAVIGATION_DELAY_MS);
  };
  return { containerRef, labelRef, iconRef, animateRef, pathRef, isActive, handleClick };
}

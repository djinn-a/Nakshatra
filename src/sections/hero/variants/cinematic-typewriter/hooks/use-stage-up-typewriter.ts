// Single responsibility: Leak-free 2-line stage-up typewriter hook with static-preview and reduced-motion freeze.
"use client";

import { useEffect, useState, type RefObject } from "react";
import { TYPEWRITER_TIMING as T, type TypewriterPhrase } from "../constants/typewriter-hero.data";

const INITIAL = { index: 0, l1: 0, l2: 0, shifted: false, exiting: false };

export function useStageUpTypewriter(phrases: readonly TypewriterPhrase[], rootRef: RefObject<HTMLElement | null>) {
  const [s, setS] = useState(INITIAL);
  const [frozen, setFrozen] = useState(false);
  const sig = `${phrases[0]?.line1 ?? ""}|${phrases[0]?.line2 ?? ""}`;

  useEffect(() => {
    const isStatic = Boolean(rootRef.current?.closest('[data-static-preview="true"]'));
    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setFrozen(isStatic || reduced);
    setS(INITIAL);
  }, [sig, rootRef]);

  const item = phrases[s.index] ?? phrases[0];

  useEffect(() => {
    if (frozen || s.exiting || !item) return;
    if (s.l1 < item.line1.length) {
      const id = setTimeout(() => setS((p) => ({ ...p, l1: p.l1 + 1 })), T.charSpeedMs);
      return () => clearTimeout(id);
    }
    if (!s.shifted) {
      const id = setTimeout(() => setS((p) => ({ ...p, shifted: true })), T.shiftPauseMs);
      return () => clearTimeout(id);
    }
    if (s.l2 < item.line2.length) {
      const id = setTimeout(() => setS((p) => ({ ...p, l2: p.l2 + 1 })), T.charSpeedMs);
      return () => clearTimeout(id);
    }
    let fade: ReturnType<typeof setTimeout> | undefined;
    const hold = setTimeout(() => {
      setS((p) => ({ ...p, exiting: true }));
      fade = setTimeout(() => setS((p) => ({ ...INITIAL, index: (p.index + 1) % phrases.length })), T.fadeMs);
    }, T.holdMs);
    return () => { clearTimeout(hold); if (fade) clearTimeout(fade); };
  }, [frozen, s.l1, s.l2, s.shifted, s.exiting, item, phrases.length]);

  return {
    line1: frozen ? item.line1 : item.line1.slice(0, s.l1),
    line2: frozen ? item.line2 : item.line2.slice(0, s.l2),
    isShifted: frozen || s.shifted, isExiting: frozen ? false : s.exiting, fullLabel: `${item.line1} ${item.line2}`,
  };
}

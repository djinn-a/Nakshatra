"use client";

import { useCallback, useEffect, useState } from "react";
import type { LayoutRecipeId, MotionPhase } from "../../data/studio-composition";

const CYCLE_ORDER: readonly MotionPhase[] = ["unfold", "handoff", "drift", "lock"];
const CYCLE_INTERVAL_MS = 3800;

export function useProjectionCycle() {
  const [phase, setPhase] = useState<MotionPhase>("unfold");
  const [recipeId, setRecipeId] = useState<LayoutRecipeId>("hero");
  const [isHovered, setIsHovered] = useState(false);
  const [manualLock, setManualLock] = useState(false);

  useEffect(() => {
    if (isHovered || manualLock) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const id = window.setInterval(() => {
      setPhase((prev) => CYCLE_ORDER[(CYCLE_ORDER.indexOf(prev) + 1) % CYCLE_ORDER.length]);
    }, CYCLE_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [isHovered, manualLock]);

  const selectPhase = useCallback((next: MotionPhase) => {
    setManualLock(true);
    setPhase(next);
  }, []);

  const selectRecipe = useCallback((next: LayoutRecipeId) => {
    setRecipeId(next);
  }, []);

  return {
    phase,
    recipeId,
    selectPhase,
    selectRecipe,
    setHovered: setIsHovered,
  };
}


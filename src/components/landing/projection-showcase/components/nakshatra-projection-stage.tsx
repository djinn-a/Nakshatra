"use client";

import { LAYOUT_RECIPES, type LayoutRecipeId, type MotionPhase } from "../../data/studio-composition";
import { useCopyHandoff } from "../hooks/use-copy-handoff";
import styles from "../styles/stage-layout.module.css";
import { AgentReceiverPill } from "./agent-receiver-pill";
import { CelestialAstrolabeSvg } from "./celestial-astrolabe-svg";
import { CodeStratumPlane } from "./code-stratum-plane";
import { PlumbBeamsSvg } from "./plumb-beams-svg";
import { RecipeSwitcher } from "./recipe-switcher";
import { StageTopBar } from "./stage-top-bar";
import { VisualUiPlane } from "./visual-ui-plane";

export interface NakshatraProjectionStageProps {
  phase: MotionPhase;
  recipeId: LayoutRecipeId;
  onSelectRecipe: (id: LayoutRecipeId) => void;
  onSelectPhase: (phase: MotionPhase) => void;
  onHoverChange: (hovered: boolean) => void;
}

export function NakshatraProjectionStage(props: NakshatraProjectionStageProps) {
  const { phase, recipeId, onSelectRecipe, onSelectPhase, onHoverChange } = props;
  const { copied, copy } = useCopyHandoff();
  const recipe = LAYOUT_RECIPES.find((r) => r.id === recipeId) ?? LAYOUT_RECIPES[0];

  return (
    <div
      id="nakshatra-projection-stage"
      data-phase={phase}
      data-recipe={recipeId}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      className={`${styles.stageRoot} mx-auto mt-8 flex min-h-[520px] w-full max-w-5xl select-none flex-col items-center justify-between overflow-hidden rounded-3xl border border-white/[0.09] bg-[#07090F] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)] sm:min-h-[660px]`}
    >
      <div className={styles.auraBase} aria-hidden="true" />
      <CelestialAstrolabeSvg phase={phase} recipeId={recipeId} />
      <StageTopBar recipe={recipe} copied={copied} onCopy={() => copy(recipe.copyCode)} />
      <div className={`${styles.perspectiveHost} relative z-10 flex w-full flex-1 items-center justify-center px-3 sm:px-4`}>
        <div className={`${styles.sculpture} relative flex h-[320px] w-full max-w-[580px] items-center justify-center sm:h-[380px] sm:max-w-[630px]`}>
          <CodeStratumPlane phase={phase} recipe={recipe} onSelectHandoff={() => onSelectPhase("handoff")} />
          <PlumbBeamsSvg phase={phase} />
          <VisualUiPlane phase={phase} recipeId={recipeId} onAdvancePhase={() => onSelectPhase(phase === "unfold" ? "handoff" : "unfold")} />
          <AgentReceiverPill phase={phase} />
        </div>
      </div>
      <RecipeSwitcher recipeId={recipeId} onSelectRecipe={onSelectRecipe} />
    </div>
  );
}

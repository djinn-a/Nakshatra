import type { LayoutRecipeId, MotionPhase } from "../../data/studio-composition";
import styles from "../styles/strata-planes.module.css";
import { VisualUiBlocks } from "./visual-ui-blocks";

interface VisualUiPlaneProps {
  phase: MotionPhase;
  recipeId: LayoutRecipeId;
  onAdvancePhase: () => void;
}

export function VisualUiPlane({ phase, recipeId, onAdvancePhase }: VisualUiPlaneProps) {
  const isDrifting = phase === "drift";
  const isMobile = recipeId === "mobile";

  return (
    <div
      role="button"
      tabIndex={0}
      data-phase={phase}
      onClick={onAdvancePhase}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onAdvancePhase(); }}
      className={`${styles.upperPlane} relative z-20 cursor-pointer rounded-2xl border p-4 sm:p-6 ${
        isMobile ? "w-[290px] max-w-full" : "w-[92%] sm:w-[96%]"
      } ${
        isDrifting
          ? "border-white/15 bg-[#0B0D14]/90"
          : "border-[#E8B758]/65 bg-[#0F131D]/95 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.92),0_0_55px_-16px_rgba(232,183,88,0.34)]"
      }`}
    >
      <div aria-hidden="true" className={`pointer-events-none transition-opacity duration-400 ${isDrifting ? "opacity-15" : "opacity-100"}`}>
        <span className="absolute -left-1.5 -top-1.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[#E8B758]" />
        <span className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 border-r-2 border-t-2 border-[#E8B758]" />
        <span className="absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#E8B758]" />
        <span className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#E8B758]" />
      </div>

      <div className="mb-4 flex items-center justify-between text-xs">
        <span className="font-medium tracking-tight text-[#EDF1FA]">Visual UI Composition</span>
        <span className={`font-mono ${isDrifting ? "text-[#7A8294]" : "text-[#F2CA78]"}`}>
          {isDrifting ? "unanchored" : "locked 1:1"}
        </span>
      </div>

      <VisualUiBlocks phase={phase} recipeId={recipeId} />
    </div>
  );
}


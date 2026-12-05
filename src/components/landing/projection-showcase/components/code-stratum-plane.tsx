import type { LayoutRecipe, MotionPhase } from "../../data/studio-composition";
import styles from "../styles/strata-planes.module.css";

interface CodeStratumPlaneProps {
  phase: MotionPhase;
  recipe: LayoutRecipe;
  onSelectHandoff: () => void;
}

export function CodeStratumPlane({ phase, recipe, onSelectHandoff }: CodeStratumPlaneProps) {
  const isHandoff = phase === "handoff";

  return (
    <div
      role="button"
      tabIndex={0}
      data-phase={phase}
      onClick={onSelectHandoff}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onSelectHandoff(); }}
      className={`${styles.lowerPlane} absolute w-[92%] cursor-pointer rounded-2xl border p-5 sm:w-[96%] sm:p-6 ${
        isHandoff
          ? "border-[#E8B758]/80 bg-[#0D1018]/98 shadow-[0_26px_64px_-14px_rgba(232,183,88,0.34)]"
          : "border-[#E8B758]/40 bg-[#0B0E15]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.92)]"
      }`}
    >
      <span aria-hidden="true" className="pointer-events-none absolute -left-1 -top-1 h-3 w-3 border-l border-t border-[#E8B758]" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-1 -right-1 h-3 w-3 border-b border-r border-[#E8B758]" />

      <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2.5 font-mono text-[11px]">
        <span className="min-w-0 truncate text-[#E8B758]">{recipe.mcpAction}</span>
        <span className="shrink-0 text-[#8E97AA]">Zero-drift code</span>
      </div>

      <div className="space-y-1.5 font-mono text-xs leading-relaxed sm:text-[12.5px]">
        <div className="truncate text-[#F4F6FA]">{recipe.componentTag}</div>
        <div className="truncate text-[#F1CB7B]">className=&quot;{recipe.tailwindClasses}&quot;</div>
        <div className="truncate text-[#98B9F2]">{recipe.themeToken}</div>
      </div>
    </div>
  );
}


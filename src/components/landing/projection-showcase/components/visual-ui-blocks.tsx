import type { LayoutRecipeId, MotionPhase } from "../../data/studio-composition";
import styles from "../styles/strata-planes.module.css";

interface VisualUiBlocksProps {
  phase: MotionPhase;
  recipeId: LayoutRecipeId;
}

export function VisualUiBlocks({ phase, recipeId }: VisualUiBlocksProps) {
  const isDrifting = phase === "drift";
  const isHandoff = phase === "handoff";
  const isMobile = recipeId === "mobile";
  const isBento = recipeId === "bento";
  const stacked = isMobile || isBento;

  return (
    <>
      <div data-drift={isDrifting} className={`${styles.fragment} ${styles.fragHero} mb-3 rounded-lg border p-3.5 ${isDrifting ? "border-white/10 bg-white/[0.02]" : "border-[#E8B758]/50 bg-[#E8B758]/[0.08]"}`}>
        <div className={`grid items-center gap-3 ${stacked ? "grid-cols-1" : "grid-cols-12"}`}>
          <div className={stacked ? "space-y-2" : "col-span-7 space-y-2"}>
            <div className="h-3 w-4/5 rounded-sm bg-[#F4F6FA]/90" />
            <div className="h-1.5 w-full rounded-sm bg-[#9EA7BA]/50" />
            <div className="flex items-center gap-2 pt-1">
              <div className="h-4 w-16 rounded-[4px] bg-[#E8B758]" />
              <div className="h-4 w-12 rounded-[4px] border border-white/25" />
            </div>
          </div>
          {!stacked && <div className="col-span-5 h-16 rounded-md border border-white/15 bg-gradient-to-br from-[#E8B758]/25 via-white/[0.06] to-transparent" />}
        </div>
      </div>

      <div data-drift={isDrifting} className={`${styles.fragment} ${styles.fragBento} mb-3 grid gap-2.5 ${isMobile ? "grid-cols-1" : "grid-cols-3"}`}>
        <div className={`col-span-2 flex h-11 items-center justify-between rounded-md border px-3 ${!isDrifting && isBento ? "border-[#E8B758]/65 bg-[#E8B758]/[0.14]" : "border-white/12 bg-white/[0.03]"}`}>
          <div className="space-y-1.5"><div className="h-1.5 w-20 rounded-sm bg-[#E2E7F2]/85" /><div className="h-1 w-28 rounded-sm bg-[#8E97AA]/50" /></div>
          <div className="h-2.5 w-6 rounded-sm bg-[#E8B758]/75" />
        </div>
        {!isMobile && (
          <div className="flex h-11 flex-col justify-center gap-1.5 rounded-md border border-white/12 bg-white/[0.03] px-3">
            <div className="h-1.5 w-11 rounded-sm bg-[#D6DCE8]/75" /><div className="h-1 w-14 rounded-sm bg-[#8E97AA]/45" />
          </div>
        )}
      </div>

      <div data-drift={isDrifting} className={`${styles.fragment} ${styles.fragAction} flex h-10 items-center justify-between rounded-md border px-3.5 ${isHandoff ? "border-[#E8B758]/75 bg-[#E8B758]/[0.16]" : "border-white/12 bg-white/[0.03]"}`}>
        <div className="h-1.5 w-28 rounded-sm bg-[#DDE2EE]/80" />
        <div className="h-4 w-14 rounded-[4px] bg-[#E8B758]/95" />
      </div>
    </>
  );
}

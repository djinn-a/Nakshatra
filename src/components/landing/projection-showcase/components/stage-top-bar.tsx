import { Check, Copy } from "lucide-react";
import type { LayoutRecipe } from "../../data/studio-composition";

interface StageTopBarProps {
  recipe: LayoutRecipe;
  copied: boolean;
  onCopy: () => void;
}

export function StageTopBar({ recipe, copied, onCopy }: StageTopBarProps) {
  return (
    <div className="relative z-20 flex w-full flex-wrap items-center justify-between gap-2 px-4 pt-4 text-xs sm:px-6 sm:pt-5">
      <div className="flex min-w-0 items-center gap-2 font-mono tabular-nums sm:gap-2.5">
        <span className="truncate text-[#E8B758]">{recipe.coordinate}</span>
        <span className="text-white/25" aria-hidden="true">·</span>
        <span className="truncate text-[#A0A9BC]">{recipe.viewport}</span>
      </div>

      <button
        type="button"
        onClick={onCopy}
        className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-[#B8C0D0] transition-colors hover:border-[#E8B758]/45 hover:text-[#F6F8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B758] sm:min-h-0 sm:py-1.5"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#E8B758]" aria-hidden="true" />
            <span className="text-[#F2CA78]">Copied Handoff</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy Exact Code</span>
          </>
        )}
      </button>
    </div>
  );
}


// Single responsibility: 4-column glassmorphic gold-bordered bottom stats bar for Film Triptych cards.

import type { TriptychStatItem } from "../constants/triptych.types";
import { TriptychStatIcon } from "./triptych-stat-icon";

export function TriptychStatsBar({ stats, compact = false }: Readonly<{ stats: readonly TriptychStatItem[]; compact?: boolean }>) {
  return (
    <div className={`grid w-full min-w-0 grid-cols-2 gap-y-2 rounded-xl border border-[#D8A44C]/35 bg-[#151811]/72 px-2 py-2 backdrop-blur-xs sm:grid-cols-4 sm:gap-x-0 sm:gap-y-0 sm:rounded-2xl sm:px-3 sm:py-3.5 lg:px-4 ${compact ? "gap-x-2 sm:gap-x-0" : "gap-x-2"}`}>
      {stats.map((item) => (
        <div
          key={item.id}
          className="flex min-w-0 flex-row items-center gap-1.5 px-1 text-left sm:gap-2 sm:px-2 sm:not-last:border-r sm:not-last:border-white/15 lg:gap-2.5 lg:px-3 first:sm:pl-0"
        >
          <TriptychStatIcon iconId={item.iconId} />
          <div className="flex min-w-0 flex-col overflow-hidden">
            <span className="font-(family-name:--font-dm-sans) text-[10px] leading-[1.1] text-white/80 sm:text-xs lg:text-[13px]">
              {item.topText}
            </span>
            <span className="mt-0.5 break-words font-(family-name:--font-playfair) text-[12px] leading-[1.1] font-semibold text-white sm:text-sm lg:text-[15px]">
              {item.mainText}
              {item.mainAccent && (
                <span className="ml-1 inline font-(family-name:--font-dm-sans) text-[10px] leading-tight font-normal text-white/75 lg:text-xs">
                  {item.mainAccent}
                </span>
              )}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

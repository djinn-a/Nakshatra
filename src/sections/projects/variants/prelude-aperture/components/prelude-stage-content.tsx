// Single responsibility: Renders side brand positioning callouts and the 3 architectural pillar cards at the base.

import { PRELUDE_COPY as v } from "../constants/prelude-copy.data";
import { PRELUDE_TIMELINES as T } from "../constants/prelude-timelines";
import track from "../styles/prelude-track.module.css";
import { PreludeBeat } from "./prelude-beat";

export function PreludeStageContent() {
  return (
    <div className={`${track.layer} pointer-events-none z-20`}>
      <PreludeBeat in="fade" r={T.datumLine.in} out="fade" o={T.datumLine.out} className="mx-auto hidden h-full w-full max-w-[1440px] items-center justify-between lg:flex" style={{ paddingInline: "var(--nt-pad-x, 3.5rem)" }}>
        <div className="flex max-w-[240px] flex-col gap-2 border-l-2 border-(--pa-accent-line) pl-3.5">
          <span className="font-(family-name:--font-dm-sans) text-[9px] font-semibold tracking-[0.24em] text-(--pa-accent) uppercase">{v.leftLabel}</span>
          <p className="font-(family-name:--font-playfair) text-base leading-snug text-(--pa-fg) italic">&ldquo;{v.splitLine}&rdquo;</p>
          <p className="font-(family-name:--font-dm-sans) text-xs leading-relaxed text-(--pa-muted)">{v.belief}</p>
        </div>
        <div className="flex max-w-[220px] flex-col items-end gap-2 border-r-2 border-(--pa-accent-line) pr-3.5 text-right">
          <span className="font-(family-name:--font-dm-sans) text-[9px] font-semibold tracking-[0.24em] text-(--pa-accent) uppercase">{v.rightLabel}</span>
          <p className="font-(family-name:--font-dm-sans) text-xs leading-relaxed text-(--pa-muted)">{v.rightBody}</p>
        </div>
      </PreludeBeat>
      <div className="inset-x-0 bottom-[2.5svh] sm:bottom-[3.5svh] mx-auto flex w-full max-w-[1220px] flex-col justify-end gap-2" style={{ position: "absolute", paddingInline: "var(--nt-pad-x, 3.5rem)" }}>
        <div className="grid grid-cols-1 gap-1.5 min-[420px]:grid-cols-3 sm:gap-3 lg:gap-4">
          {v.pillars.map((item, i) => (
            <PreludeBeat key={item.numeral} in="below-sm" r={T.index[i]} out="above" o={T.indexOut} className="flex flex-col gap-0.5 rounded-[12px] border border-(--pa-card-border) bg-(--pa-card-bg) p-2 text-left shadow-md backdrop-blur-md sm:gap-1 sm:px-3.5 sm:py-2.5 lg:px-4 lg:py-3">
              <span className="truncate font-(family-name:--font-playfair) text-[11px] font-semibold text-(--pa-fg) sm:text-sm lg:text-[15px]">{item.label}</span>
              <p className="line-clamp-2 font-(family-name:--font-dm-sans) text-[9.5px] leading-tight text-(--pa-muted) sm:text-[11px] sm:leading-snug lg:line-clamp-none lg:text-xs">{item.desc}</p>
            </PreludeBeat>
          ))}
        </div>
      </div>
    </div>
  );
}

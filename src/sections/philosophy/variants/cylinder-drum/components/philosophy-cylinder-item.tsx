// Single responsibility: Single 3D barrel item with focal line bar, USP pill strip, title, and segments.

import type { RefObject } from "react";
import type { PhilosophyTabItem } from "../constants/philosophy-types";
import barrelStyles from "../styles/cylinder-barrel.module.css";
import mStyles from "../styles/philosophy-mobile.module.css";
import { PhilosophyItemSegments } from "./philosophy-item-segments";

export interface PhilosophyCylinderItemProps {
  readonly tab: PhilosophyTabItem;
  readonly index: number;
  readonly itemRefs: RefObject<(HTMLDivElement | null)[]>;
  readonly lineRefs: RefObject<(HTMLSpanElement | null)[]>;
  readonly pillRefs: RefObject<(HTMLDivElement | null)[]>;
}

export function PhilosophyCylinderItem({ tab, index, itemRefs, lineRefs, pillRefs }: PhilosophyCylinderItemProps) {
  return (
    <div
      ref={(el) => { itemRefs.current[index] = el; }}
      className={`${barrelStyles.cylinderItem} ${mStyles.mCylinderItem} relative flex flex-col items-start justify-start gap-1 self-stretch pr-3 pl-4 lg:gap-1.5 lg:pr-7 lg:pl-11`}
    >
      <span aria-hidden="true" className="absolute top-0.5 bottom-0.5 left-0 w-[2.5px] rounded-full bg-(--ph-brand-faint) lg:left-4">
        <span
          ref={(el) => { lineRefs.current[index] = el; }}
          className={`${barrelStyles.cylinderLineFill} block h-full w-full rounded-full bg-linear-to-b from-(--ph-brand) via-(--ph-brand) to-(--ph-gold)`}
        />
      </span>
      <div
        ref={(el) => { pillRefs.current[index] = el; }}
        className="inline-flex flex-wrap items-center gap-1.5 text-[9.5px] font-semibold tracking-[0.14em] uppercase transition-transform duration-300 lg:text-[10px]"
      >
        <span className="font-mono text-(--ph-gold)">{tab.indexLabel}</span>
        <span className="opacity-35 text-(--ph-brand)">·</span>
        <span className="text-(--ph-brand-muted)">{tab.categoryTag}</span>
        <span className="opacity-35 text-(--ph-brand)">·</span>
        <span className="rounded-full border border-(--ph-brand-faint) bg-(--ph-brand-faint) px-2 py-0.5 text-[9px] font-bold tracking-[0.12em] text-(--ph-brand) lg:text-[9.5px]">
          {tab.uspMetric}
        </span>
      </div>
      <h3 className="m-0 font-(family-name:--font-playfair) text-xl leading-6 font-semibold text-(--ph-brand) sm:text-2xl sm:leading-8 lg:text-[31px] lg:leading-[1.2]">
        {tab.title}
      </h3>
      <PhilosophyItemSegments segments={tab.segments} />
    </div>
  );
}

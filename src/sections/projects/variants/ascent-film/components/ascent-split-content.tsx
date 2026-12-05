// Single responsibility: Right-side editorial title, description, and 2x2 feature grid panel for Ascent split chapters.

import type { AscentSplitSlide } from "../constants/ascent-slides.data";
import track from "../styles/ascent-track.module.css";
import { AscentBeat } from "./ascent-beat";

export function AscentSplitContent({ slide, range }: { readonly slide: AscentSplitSlide; readonly range: readonly [number, number] }) {
  return (
    <div className={`${track.panel} z-20`}>
      <div className="mx-auto flex w-full max-w-[1440px] lg:justify-end lg:px-2 xl:px-6">
        <AscentBeat in="right" r={range} className="flex w-full min-w-0 flex-col gap-3 sm:gap-4 lg:w-[46%] lg:max-w-[590px] xl:w-[48%] xl:max-w-[600px] xl:gap-5">
          <div className="flex min-w-0 flex-col gap-2 lg:gap-2.5">
            <h3 className="font-(family-name:--font-playfair) text-2xl leading-tight font-semibold text-(--af-fg) sm:text-3xl lg:text-[40px] lg:leading-[52px]">
              {slide.title}
            </h3>
            <p className="max-w-[540px] font-(family-name:--font-dm-sans) text-xs leading-[1.45] text-(--af-muted) sm:text-sm sm:leading-6 lg:text-[16px] lg:leading-[25px]">
              {slide.description}
            </p>
          </div>
          <div className="grid min-w-0 grid-cols-1 items-stretch gap-2.5 min-[400px]:grid-cols-2 sm:gap-3 lg:gap-3.5 xl:gap-4">
            {slide.features.map((f) => (
              <div key={f.id} className="flex h-full min-w-0 flex-col justify-start gap-1 rounded-[12px] border border-(--af-card-border) bg-(--af-card-bg) p-2.5 sm:gap-1.5 sm:p-3.5 lg:min-h-[112px] xl:min-h-[124px] xl:p-4">
                <h4 className="font-(family-name:--font-playfair) text-xs leading-5 font-semibold text-(--af-card-title) sm:text-base lg:text-[18px] lg:leading-6">
                  {f.title}
                </h4>
                <p className="font-(family-name:--font-dm-sans) text-[10.5px] leading-[1.35] text-(--af-muted) sm:text-xs sm:leading-4.5 lg:text-[13.5px] lg:leading-5">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </AscentBeat>
      </div>
    </div>
  );
}

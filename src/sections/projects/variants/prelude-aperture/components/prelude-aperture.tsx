// Single responsibility: Renders the center portrait aperture card using bridged or fallback media.

import { PRELUDE_COPY as v } from "../constants/prelude-copy.data";
import { PRELUDE_TIMELINES as T } from "../constants/prelude-timelines";
import kf from "../styles/prelude-keyframes.module.css";
import track from "../styles/prelude-track.module.css";
import { PreludeBeat } from "./prelude-beat";

const SHIFT_VARS = { "--ox": "var(--ap-ox, 0px)", "--oy": "var(--ap-oy, -15.5svh)", "--os": "var(--ap-os, 0.9)", "--oo": 1 } as const;

export function PreludeAperture({ src, alt }: { readonly src: string; readonly alt: string }) {
  return (
    <div className={`${track.layer} z-10`}>
      <PreludeBeat out="shift-o" o={T.stageMorph} vars={SHIFT_VARS} className={track.layer}>
        <PreludeBeat in="fade" r={[0, 4]} className={`${track.apertureCard} absolute top-(--ap-top) left-1/2 h-(--ap-h) w-(--ap-w) -translate-x-1/2 overflow-hidden rounded-[20px] shadow-[0_24px_60px_-15px_rgba(20,18,12,0.35)]`}>
          <img src={src} alt={alt} className="h-full w-full scale-[1.02] object-cover" />
          <PreludeBeat in="fade" r={T.dim.in} className="absolute inset-0 bg-linear-to-t from-[#0D0F0A]/88 via-[#0D0F0A]/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end gap-1.5 px-5 pb-6 text-center">
            <PreludeBeat in="blur" r={T.word.in} out="fade" o={T.word.out} as="span" className={`${kf.goldText} font-(family-name:--font-playfair) text-[clamp(32px,4vw,56px)] leading-[1.05] font-semibold italic`}>
              {v.word}
            </PreludeBeat>
            <PreludeBeat in="below-sm" r={T.gloss.in} out="fade" o={T.gloss.out} as="span" className="font-(family-name:--font-dm-sans) text-[9px] font-semibold tracking-[0.22em] text-[#F3DCA6]/95 uppercase">
              {v.gloss}
            </PreludeBeat>
          </div>
        </PreludeBeat>
      </PreludeBeat>
    </div>
  );
}

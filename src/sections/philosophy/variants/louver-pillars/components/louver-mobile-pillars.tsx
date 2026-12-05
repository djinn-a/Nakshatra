// Single responsibility: Mobile & tablet (<1024px) 4 horizontal alternating pillar strips with louver animations.

import Image from "next/image";
import type { CSSProperties } from "react";
import { LOUVER_PILLARS } from "../constants/louver-pillars.data";
import mStyles from "../styles/louver-mobile.module.css";

export function LouverMobilePillars() {
  return (
    <div role="region" aria-label="Four Pillars of Living" className="flex w-full flex-col lg:hidden">
      {LOUVER_PILLARS.map((pillar, index) => {
        const isTextLeft = index % 2 === 0;
        const cssVars = {
          "--m-start": `${14 + index * 10}%`,
          "--m-end": `${42 + index * 10}%`,
          "--m-slide-x": isTextLeft ? "-18px" : "18px",
        } as CSSProperties;

        return (
          <article
            key={pillar.id}
            style={cssVars}
            className={`${mStyles.mPillarCard} relative flex h-[98px] w-full items-center overflow-hidden bg-(--lp-bg) sm:h-[132px] ${
              isTextLeft ? "justify-start pl-[35px] sm:pl-12" : "justify-end pr-[36px] sm:pr-12"
            }`}
          >
            <div className={`pointer-events-none absolute inset-y-0 w-[60%] overflow-hidden ${isTextLeft ? "right-0" : "left-0"}`}>
              <Image src={pillar.imageSrc} alt={pillar.imageAlt} fill loading="lazy" decoding="async" sizes="60vw" className={`${mStyles.mPillarPhoto} object-cover object-center`} />
              <div style={{ background: isTextLeft ? "var(--lp-grad-left)" : "var(--lp-grad-right)" }} className="absolute -inset-1" />
            </div>
            <h3 className={`${mStyles.mPillarLabel} relative z-10 m-0 font-(family-name:--font-playfair) text-[16px] leading-[24px] font-bold text-(--lp-fg) select-none sm:text-xl sm:leading-7`}>
              {pillar.title}
            </h3>
            {pillar.hasRightBorder && (
              <span aria-hidden="true" className={`${mStyles.mBrassLine} pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[1.09px] bg-(--lp-brass)`} />
            )}
          </article>
        );
      })}
    </div>
  );
}


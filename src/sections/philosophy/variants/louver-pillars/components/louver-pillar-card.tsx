// Single responsibility: Desktop 3D Louver pillar card with optical zoom, vertical label & brass divider.

import Image from "next/image";
import type { CSSProperties } from "react";
import type { LouverPillarItem } from "../constants/louver-pillars.types";
import labelStyles from "../styles/louver-labels.module.css";
import mStyles from "../styles/louver-mobile.module.css";
import pillarStyles from "../styles/louver-pillars.module.css";

interface LouverPillarCardProps {
  readonly pillar: LouverPillarItem;
  readonly index: number;
}

export function LouverPillarCard({ pillar, index }: LouverPillarCardProps) {
  const isTop = pillar.imageAnchor === "top";
  const cssVars = {
    "--col-start": `${10 + index * 11}%`,
    "--col-end": `${44 + index * 11}%`,
    "--label-slide-y": isTop ? "22px" : "-22px",
    "--line-origin": isTop ? "top center" : "bottom center",
  } as CSSProperties;

  return (
    <article
      style={cssVars}
      className={`${pillarStyles.pillarCard} ${mStyles.mPillarCard} relative h-[155px] w-full shrink-0 overflow-hidden rounded-xl border border-(--lp-border-soft) bg-(--lp-bg) sm:h-[340px] sm:rounded-none sm:border-0 lg:h-full lg:w-[145px] xl:w-[179px] 2xl:w-[210px]`}
    >
      <div
        style={{ left: `${pillar.imageLeftPx}px` }}
        className={`pointer-events-none absolute inset-0 overflow-hidden max-lg:top-0! max-lg:left-0! lg:inset-x-auto lg:h-[63.5%] lg:w-[286px] 2xl:w-[320px] ${
          isTop ? "lg:top-0 lg:bottom-auto" : "lg:top-auto lg:bottom-0"
        }`}
      >
        <Image src={pillar.imageSrc} alt={pillar.imageAlt} width={286} height={429} loading="lazy" decoding="async" sizes="(min-width: 1536px) 320px, 286px" className={`${pillarStyles.pillarPhoto} ${mStyles.mPillarPhoto} h-full w-full object-cover`} />
        <div style={{ background: isTop ? "var(--lp-grad-top)" : "var(--lp-grad-bottom)" }} className="absolute -inset-1" />
      </div>
      <h3
        style={{ top: `${(pillar.labelTopPx / 704) * 100}%` }}
        className={`${labelStyles.pillarLabel} pointer-events-none absolute inset-x-3 bottom-3 z-10 m-0 font-(family-name:--font-playfair) text-lg leading-6 font-semibold text-(--lp-fg) select-none max-lg:top-auto! sm:left-[50%] sm:bottom-6 sm:origin-[0_0] sm:-rotate-90 sm:text-2xl sm:whitespace-nowrap lg:bottom-auto lg:left-[54px] lg:text-2xl lg:leading-8 xl:left-[69px] xl:text-3xl xl:leading-10 2xl:left-[82px]`}
      >
        {pillar.title}
      </h3>
      {pillar.hasRightBorder && <span aria-hidden="true" className={`${pillarStyles.brassLine} pointer-events-none absolute top-0 right-0 bottom-0 z-20 hidden w-[2px] bg-(--lp-brass) sm:block`} />}
    </article>
  );
}


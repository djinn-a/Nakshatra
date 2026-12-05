// Single responsibility: Composes the 5-card bento collage stage and Phase 4 Results panel.
"use client";

import Image from "next/image";
import type { RefObject } from "react";
import { BENTO_HERO_DATA } from "../constants/bento-hero.data";
import mStyles from "../styles/bento-mobile.module.css";
import morphStyles from "../styles/bento-morph.module.css";
import resultsStyles from "../styles/bento-results.module.css";
import mResultsStyles from "../styles/bento-results-mobile.module.css";
import trackStyles from "../styles/bento-track.module.css";
import { BentoResultsPanel } from "./bento-results-panel";
import { BentoSideColumn } from "./bento-side-column";

interface BentoStageProps {
  readonly mainImage: string;
  readonly mainAlt: string;
  readonly sectionRef: RefObject<HTMLElement | null>;
}

export function BentoStage({ mainImage, mainAlt, sectionRef }: BentoStageProps) {
  return (
    <div className={`${trackStyles.stageCanvas} ${mStyles.mStageCanvas} flex flex-col items-center gap-6 px-4 pb-12`}>
      <div className={`${resultsStyles.collageStage} ${mResultsStyles.mCollageStage}`}>
        <div
          className={`${morphStyles.centerHero} ${mStyles.mCenterHero} relative aspect-video w-full max-w-[1280px] overflow-hidden rounded-[999px] lg:aspect-auto lg:max-w-none`}
        >
          <Image
            src={mainImage}
            alt={mainAlt}
            fill
            priority
            fetchPriority="high"
            decoding="async"
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <BentoSideColumn cards={BENTO_HERO_DATA.leftCards} className={`${morphStyles.leftRail} ${mStyles.mLeftRail}`} />
        <BentoSideColumn cards={BENTO_HERO_DATA.rightCards} className={`${morphStyles.rightRail} ${mStyles.mRightRail}`} />
        <div aria-hidden="true" className={`${resultsStyles.stageDimVeil} ${mResultsStyles.mStageDimVeil}`} />
      </div>
      <BentoResultsPanel sectionRef={sectionRef} />
    </div>
  );
}

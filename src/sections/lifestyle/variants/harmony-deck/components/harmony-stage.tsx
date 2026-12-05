// Single responsibility: Composes the 3-column desktop stage (left copy, 3D reel, right copy).

import type { HarmonyCardItem } from "../constants/harmony-deck.types";
import trackStyles from "../styles/harmony-track.module.css";
import { HarmonyImageReel } from "./harmony-image-reel";
import { HarmonySideCopy } from "./harmony-side-copy";

interface HarmonyStageProps {
  readonly cards: readonly HarmonyCardItem[];
  readonly floatIndex: number;
}

export function HarmonyStage({ cards, floatIndex }: HarmonyStageProps) {
  return (
    <div className={`${trackStyles.stageWrap} relative z-10 mx-auto mt-3 hidden w-full max-w-[1343px] items-center justify-center px-2 sm:mt-4 sm:px-4 lg:mt-[56px] lg:flex lg:px-0`}>
      <div className="mx-auto flex w-full items-center justify-center gap-6">
        <HarmonySideCopy side="left" cards={cards} floatIndex={floatIndex} />
        <HarmonyImageReel cards={cards} floatIndex={floatIndex} />
        <HarmonySideCopy side="right" cards={cards} floatIndex={floatIndex} />
      </div>
    </div>
  );
}

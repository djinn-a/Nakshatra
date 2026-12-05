// Single responsibility: Renders an individual architectural card and optionally exposes a motion bridge anchor.

import type { MotionBridgeRole } from "@/types";
import type { AboutCardItem } from "../constants/about-cards.data";

export interface CardBoxProps {
  readonly card: AboutCardItem;
  readonly animationClassName?: string;
  readonly bridgeOut?: MotionBridgeRole;
}

export function CardBox({ card, animationClassName = "", bridgeOut }: CardBoxProps) {
  return (
    <div
      className={`${animationClassName} relative aspect-[86/97] w-full overflow-hidden rounded-[10px] bg-(--ar-card-bg) lg:aspect-auto lg:h-[clamp(185px,24.5svh,240px)] lg:rounded-[26px]`}
    >
      <img
        src={card.src}
        alt={card.alt}
        loading="eager"
        decoding="async"
        data-bridge-out={bridgeOut}
        className="h-full w-full scale-[1.03] object-cover"
      />
    </div>
  );
}

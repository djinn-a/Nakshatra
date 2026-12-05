// Single responsibility: Desktop (>= 1024px) horizontal spine accordion stage wrapper.

import type { AmenityCardItem } from "../../../schema";
import cardStyles from "../styles/amenities-card.module.css";
import { AmenityDesktopCard } from "./amenity-desktop-card";

interface AmenitiesDesktopStageProps {
  readonly items: readonly AmenityCardItem[];
  readonly activeIndex: number;
  readonly onSelect: (index: number) => void;
}

export function AmenitiesDesktopStage({ items, activeIndex, onSelect }: Readonly<AmenitiesDesktopStageProps>) {
  return (
    <div className={cardStyles.desktopWrapper}>
      <div className={cardStyles.desktopStage}>
        {items.map((item, idx) => (
          <AmenityDesktopCard key={item.id} item={item} index={idx} activeIndex={activeIndex} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}

// Single responsibility: Mobile (< 1024px) vertical click-to-expand accordion stack wrapper.

import type { AmenityCardItem } from "../../../schema";
import mobileStyles from "../styles/amenities-mobile.module.css";
import { AmenityMobileCard } from "./amenity-mobile-card";

interface AmenitiesMobileStackProps {
  readonly items: readonly AmenityCardItem[];
  readonly activeIndex: number;
  readonly onSelect: (index: number) => void;
}

export function AmenitiesMobileStack({ items, activeIndex, onSelect }: Readonly<AmenitiesMobileStackProps>) {
  return (
    <div className={mobileStyles.mobileWrapper}>
      <div className={mobileStyles.mobileStage}>
        {items.map((item, idx) => (
          <AmenityMobileCard key={item.id} item={item} index={idx} activeIndex={activeIndex} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}

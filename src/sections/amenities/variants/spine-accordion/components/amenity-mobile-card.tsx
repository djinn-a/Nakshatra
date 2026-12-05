// Single responsibility: Mobile (< 1024px) click-to-expand vertical accordion card with tall hero photo & header bar.

import Image from "next/image";
import type { AmenityCardItem } from "../../../schema";
import mobileStyles from "../styles/amenities-mobile.module.css";
import mobileMotion from "../styles/amenities-mobile-motion.module.css";
import { AmenityFeatureIcon } from "./amenity-feature-icon";
import { AmenityNotchCutout } from "./amenity-notch-cutout";

interface AmenityMobileCardProps {
  readonly item: AmenityCardItem;
  readonly index: number;
  readonly activeIndex: number;
  readonly onSelect: (index: number) => void;
}

export function AmenityMobileCard({ item, index, activeIndex, onSelect }: Readonly<AmenityMobileCardProps>) {
  const state = index < activeIndex ? "left" : index === activeIndex ? "open" : "right";
  const isOpen = state === "open";

  return (
    <article aria-label={`${item.number} ${item.title}`} className={mobileStyles.mCardItem}>
      <button type="button" onClick={() => onSelect(index)} data-state={state} aria-expanded={isOpen} aria-label={`Open ${item.number} ${item.title}`} className={`${mobileStyles.mBarBtn} ${mobileMotion.mBarMotion} flex items-center justify-between`}>
        <span className="flex items-center gap-3.5 text-[var(--ea-muted)] transition-colors duration-300">
          <span className="font-(family-name:--font-playfair) text-2xl leading-none">{item.number}</span>
          <span className="font-(family-name:--font-dm-sans) text-xs font-medium tracking-[0.14em] uppercase">{item.title}</span>
        </span>
        <span className="inline-block text-sm text-[var(--ea-muted)]" aria-hidden="true">↗</span>
      </button>
      <div data-state={state} aria-hidden={!isOpen} className={mobileMotion.mExpandGrid}>
        <div className={mobileMotion.mExpandInner}>
          <div className={mobileStyles.mOpenContent}>
            <div className={`flex flex-col items-start ${mobileMotion.mCopyReveal}`}>
              <div className="flex items-center gap-3"><AmenityFeatureIcon iconId={item.iconId} /><h3 className="font-(family-name:--font-playfair) text-[20px] leading-[28px] font-bold text-[var(--ea-ink)] transition-colors duration-300">{item.title}</h3></div>
              <p className="mt-4 font-(family-name:--font-dm-sans) text-[16px] leading-[24px] font-normal text-[var(--ea-body)] transition-colors duration-300">{item.description}</p>
            </div>
            <div className={`${mobileStyles.mPhotoFrame} ${mobileMotion.mPhotoReveal}`}>
              <div className={mobileStyles.mPhotoClip}><Image src={item.imageSrc} alt={item.imageAlt} fill sizes="95vw" style={{ objectPosition: item.objectPosition ?? "center" }} className={`object-cover ${mobileMotion.mKenBurns}`} /></div>
              <AmenityNotchCutout number={item.number} title={item.title} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

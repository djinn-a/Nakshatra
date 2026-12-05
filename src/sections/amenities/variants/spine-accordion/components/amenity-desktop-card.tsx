// Single responsibility: Desktop flex accordion card ([Spine Trigger] + [Staggered Copy] + [Physical Photo Unfold]).

import Image from "next/image";
import type { AmenityCardItem } from "../../../schema";
import cardStyles from "../styles/amenities-card.module.css";
import copyMotion from "../styles/amenities-desktop-copy.module.css";
import shrinkMotion from "../styles/amenities-desktop-shrink.module.css";
import { AmenityDesktopSpine } from "./amenity-desktop-spine";
import { AmenityFeatureIcon } from "./amenity-feature-icon";
import { AmenityNotchCutout } from "./amenity-notch-cutout";

interface AmenityDesktopCardProps {
  readonly item: AmenityCardItem;
  readonly index: number;
  readonly activeIndex: number;
  readonly onSelect: (index: number) => void;
}

export function AmenityDesktopCard({ item, index, activeIndex, onSelect }: Readonly<AmenityDesktopCardProps>) {
  const state = index < activeIndex ? "left" : index === activeIndex ? "open" : "right";
  const isOpen = state === "open";

  return (
    <article data-state={state} aria-label={`${item.number} ${item.title}`} className={`${cardStyles.desktopCard} ${shrinkMotion.cardFlex}`}>
      <AmenityDesktopSpine item={item} index={index} state={state} onSelect={onSelect} />
      <div aria-hidden={!isOpen} className={cardStyles.openViewport}>
        <div className={cardStyles.openUnit}>
          <div data-state={state} className={`${cardStyles.editorialCol} ${copyMotion.copyCol}`}>
            <div className={cardStyles.editorialInner}>
              <div className={copyMotion.staggerIcon}><AmenityFeatureIcon iconId={item.iconId} /></div>
              <h3 className={`mt-5 font-(family-name:--font-playfair) text-2xl font-semibold leading-snug text-[var(--ea-ink)] transition-colors duration-300 lg:text-[48px] lg:leading-[68px] ${copyMotion.staggerTitle}`}>{item.title}</h3>
              <p className={`mt-5 max-w-[34ch] font-(family-name:--font-dm-sans) text-sm leading-6 text-[var(--ea-body)] transition-colors duration-300 lg:text-[20px] lg:leading-[32px] ${copyMotion.staggerDesc}`}>{item.description}</p>
            </div>
          </div>
          <div className={cardStyles.photoOuter}>
            <div data-state={state} className={`${cardStyles.photoFrame} ${shrinkMotion.photoBase}`}>
              <div className={cardStyles.photoClip}><Image src={item.imageSrc} alt={item.imageAlt} fill priority={index === 0} sizes="(min-width: 1024px) 52vw, 95vw" style={{ objectPosition: item.objectPosition ?? "center" }} className={`object-cover ${shrinkMotion.kenBurnsImg}`} /></div>
              <div data-state={state} className={`pointer-events-none absolute inset-0 z-20 ${copyMotion.notchReveal}`}><AmenityNotchCutout number={item.number} title={item.title} /></div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

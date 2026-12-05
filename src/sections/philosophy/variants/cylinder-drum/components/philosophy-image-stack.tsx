// Single responsibility: Left 3D Concave Image Drum synced with the cylinder via data-phil-img-index.

import Image from "next/image";
import type { PhilosophyTabItem } from "../constants/philosophy-types";
import imgStyles from "../styles/philosophy-images.module.css";
import mStyles from "../styles/philosophy-mobile.module.css";
import { BotanicalCompassRing } from "./botanical-compass-ring";

export function PhilosophyImageStack({ tabs }: { readonly tabs: readonly PhilosophyTabItem[] }) {
  return (
    <div className={`${mStyles.mImageStack} relative flex h-[clamp(190px,32svh,250px)] w-full max-w-[420px] items-center justify-center sm:h-[210px] sm:max-w-[540px] lg:h-[clamp(285px,40svh,375px)] lg:w-[46%] lg:max-w-[580px] lg:shrink-0`}>
      <BotanicalCompassRing />
      <div className={`${imgStyles.imageDrumPerspective} relative grid h-full w-full grid-rows-[100%] overflow-visible lg:aspect-194/113`}>
        {tabs.map((tab, index) => (
          <div key={tab.id} data-phil-img-index={index} className={`${imgStyles.drumImageCard} col-start-1 row-start-1 h-full min-h-0 w-full overflow-visible`}>
            <Image
              src={tab.imageSrc}
              alt={tab.imageAlt}
              width={660}
              height={395}
              unoptimized
              loading="eager"
              decoding="async"
              sizes="(max-width: 1023px) 100vw, 660px"
              className={`${imgStyles.softCloudMask} h-full w-full object-contain`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

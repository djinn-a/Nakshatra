// Single responsibility: Renders one overflow-clipped card row with its rising panoramic slice and stationary white twin.

import Image from "next/image";
import { PANORAMIC_HEADER } from "../constants/panoramic.data";
import type { PanoramicCardItem, RowCustomVars } from "../constants/panoramic.types";
import curtainStyles from "../styles/panoramic-curtain.module.css";
import { PanoramicRowContent } from "./panoramic-row-content";

interface PanoramicCardRowProps {
  readonly item: PanoramicCardItem;
}

export function PanoramicCardRow({ item }: PanoramicCardRowProps) {
  const rowVars: RowCustomVars = {
    "--row-index": item.index,
    "--row-p": `var(--p${item.index}, 0)`,
  };

  return (
    <article
      style={rowVars}
      className={`${curtainStyles.cardRow} relative w-full bg-(--pc-bg) transition-colors duration-300`}
    >
      <PanoramicRowContent item={item} theme="base" />
      <div
        aria-hidden="true"
        className={`${curtainStyles.sliceCurtain} pointer-events-none absolute inset-0 z-10`}
      >
        <div className={curtainStyles.panoramaCanvas}>
          <Image
            src={PANORAMIC_HEADER.panoramaSrc}
            alt=""
            fill
            sizes="(max-width: 1360px) 100vw, 1320px"
            className={`${curtainStyles.panoramaPhoto} object-cover object-[50%_62.3%]`}
          />
          <div className="absolute inset-0 bg-(--pc-scrim)" />
        </div>
        <div className={`${curtainStyles.whiteCopyTwin} relative z-10 h-full w-full`}>
          <PanoramicRowContent item={item} theme="light" />
        </div>
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-(--pc-border)"
      />
    </article>
  );
}

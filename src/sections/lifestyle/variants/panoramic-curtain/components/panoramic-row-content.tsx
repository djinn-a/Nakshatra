// Single responsibility: Renders one row's Lucide icon, Playfair title, and DM Sans description in base or light theme.

import { Home, Landmark, Sparkles, Trees, type LucideIcon } from "lucide-react";
import type { PanoramicCardItem, PanoramicIconKey } from "../constants/panoramic.types";

const ICONS: Record<PanoramicIconKey, LucideIcon> = {
  home: Home,
  sparkles: Sparkles,
  trees: Trees,
  landmark: Landmark,
};

interface PanoramicRowContentProps {
  readonly item: PanoramicCardItem;
  readonly theme: "base" | "light";
}

export function PanoramicRowContent({ item, theme }: PanoramicRowContentProps) {
  const isLight = theme === "light";
  const TitleTag = isLight ? "span" : "h3";
  const Icon = ICONS[item.iconKey];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 py-2 text-center sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-4 lg:pl-8 lg:pr-8 lg:text-left xl:pr-[140px]">
      <div className="flex shrink-0 items-center justify-center gap-2.5 lg:w-[380px] lg:justify-start lg:gap-3">
        <Icon
          aria-hidden="true"
          strokeWidth={1.65}
          className={`size-4 shrink-0 sm:size-5 lg:size-6 ${isLight ? "text-white" : "text-(--pc-title)"}`}
        />
        <TitleTag
          className={`font-(family-name:--font-playfair) text-sm font-semibold leading-5 sm:text-base lg:text-lg xl:text-xl xl:leading-7 ${
            isLight ? "text-white" : "text-(--pc-title)"
          }`}
        >
          {item.title}
        </TitleTag>
      </div>
      <div className="max-w-[300px] sm:max-w-[480px] lg:w-[660px] lg:max-w-none lg:pl-5">
        <p
          className={`font-(family-name:--font-dm-sans) text-xs font-normal leading-4 sm:text-sm sm:leading-5 lg:text-lg lg:leading-7 xl:text-xl xl:leading-8 ${
            isLight ? "text-white" : "text-(--pc-body)"
          }`}
        >
          {item.description}
        </p>
      </div>
    </div>
  );
}

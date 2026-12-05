// Single responsibility: Expanded desktop/tablet details panel with token surface & ticket-notched media.

import { ArrowUpRight } from "lucide-react";
import panelStyles from "../styles/details-panel.module.css";
import type { TabbedAmenityItem } from "../types";

interface Props {
  item: TabbedAmenityItem;
  isExpanded: boolean;
}

export function DesktopDetailsPanel({ item, isExpanded }: Readonly<Props>) {
  return (
    <div className={panelStyles.panel}>
      <div className={panelStyles.textCol}>
        <div className="w-full flex flex-col gap-2.5 lg:gap-3.5 items-start text-left">
          <h3
            className="text-[20px] lg:text-[26px] font-semibold leading-[1.22]"
            style={{ color: "var(--ta-fg)", fontFamily: "var(--font-playfair, Georgia, serif)" }}
          >
            {item.title}
          </h3>
          <p className="text-[13px] lg:text-[15px] leading-[1.6]" style={{ color: "var(--ta-muted)" }}>
            {item.description}
          </p>
        </div>

        <a
          href={item.ctaHref}
          tabIndex={isExpanded ? 0 : -1}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-opacity duration-200 hover:opacity-90 shrink-0"
          style={{ backgroundColor: "var(--ta-accent)", color: "var(--ta-accent-fg)" }}
        >
          <span>{item.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <div className={panelStyles.mediaFrame}>
        <img
          src={item.imageSrc}
          alt={item.imageAlt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

"use client";
// Single responsibility: Zero-JS mobile card that morphs cleanly from 60px photo pill into expanded details card.

import { ArrowUpRight, ChevronUp } from "lucide-react";
import type { MouseEvent } from "react";
import mobileStyles from "../styles/mobile-accordion.module.css";
import type { TabbedAmenityItem } from "../types";

interface Props { item: TabbedAmenityItem; isExpanded: boolean; onToggle: (id: string) => void; }

export function MobileAccordionItem({ item, isExpanded, onToggle }: Readonly<Props>) {
  const handleExpandedClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!(e.target as HTMLElement).closest("a, button")) onToggle(item.id);
  };

  return (
    <article className={mobileStyles.mobileCard}>
      <div className={mobileStyles.pillSlot} data-hidden={isExpanded} inert={isExpanded}>
        <div className={mobileStyles.gridInner}>
          <button type="button" onClick={() => onToggle(item.id)} aria-expanded={isExpanded} className={mobileStyles.triggerBtn}>
            <img src={item.imageSrc} alt="" loading="lazy" decoding="async" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
            <span className={mobileStyles.triggerScrim} aria-hidden="true" />
            <span className="relative z-10 text-white font-semibold text-[15px]">{item.shortLabel}</span>
            <span className={mobileStyles.arrowIcon} aria-hidden="true"><ArrowUpRight className="w-4 h-4" /></span>
          </button>
        </div>
      </div>

      <div className={mobileStyles.cardSlot} data-expanded={isExpanded} inert={!isExpanded}>
        <div className={mobileStyles.gridInner}>
          <div onClick={handleExpandedClick} className="p-4 flex flex-col gap-3 text-left cursor-pointer">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-[18px] font-semibold leading-snug" style={{ color: "var(--ta-fg)", fontFamily: "var(--font-playfair, Georgia, serif)" }}>{item.title}</h3>
              <button type="button" onClick={() => onToggle(item.id)} aria-label={`Collapse ${item.title}`} className="shrink-0 rounded-full p-1.5 border" style={{ borderColor: "var(--ta-border)", color: "var(--ta-muted)" }}>
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-[13px] leading-[1.6]" style={{ color: "var(--ta-muted)" }}>{item.description}</p>
            <a href={item.ctaHref} tabIndex={isExpanded ? 0 : -1} className="inline-flex items-center gap-1.5 self-start rounded-full px-3.5 py-1.5 text-[12px] font-semibold" style={{ backgroundColor: "var(--ta-accent)", color: "var(--ta-accent-fg)" }}>
              <span>{item.ctaLabel}</span><ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <div className={mobileStyles.mobileMedia}>
              <img src={item.imageSrc} alt={item.imageAlt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

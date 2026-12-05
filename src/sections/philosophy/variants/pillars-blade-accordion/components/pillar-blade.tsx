"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PillarBladeItem } from "../data";
import blades from "../styles/blades.module.css";
import mobile from "../styles/mobile.module.css";

interface PillarBladeProps {
  item: PillarBladeItem;
  isActive: boolean;
  onSelect: () => void;
}

export function PillarBlade({ item, isActive, onSelect }: PillarBladeProps) {
  return (
    <div
      className={`${blades.tab} ${mobile.tab}`}
      data-active={isActive}
      onClick={onSelect}
      role={isActive ? undefined : "button"}
      tabIndex={isActive ? undefined : 0}
      aria-label={isActive ? undefined : `Show ${item.title.toLowerCase()}`}
      onKeyDown={(e) => { if (!isActive && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onSelect(); } }}
    >
      <img src={item.bgImage} alt="" className={blades.bgImg} />
      <div className={blades.overlay} aria-hidden="true" />
      <div className={`${blades.content} ${mobile.content}`}>
        <div className={`${blades.expanded} ${mobile.expanded}`} aria-hidden={!isActive}>
          <h2 className={`${blades.title} ${mobile.title}`}>{item.title}</h2>
          <div className={`${blades.details} ${mobile.details}`}>
            <p className={`${blades.subtitle} ${mobile.subtitle}`}>{item.subtitle}</p>
            <Link href={item.href} className={blades.link} tabIndex={isActive ? 0 : -1} onClick={(e) => e.stopPropagation()}>
              {item.linkText} <ArrowRight className={blades.arrow} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={`${blades.collapsedLabel} ${mobile.collapsedLabel}`} aria-hidden="true">
          <span className={`${blades.verticalText} ${mobile.verticalText}`}>{item.title}</span>
        </div>
      </div>
    </div>
  );
}

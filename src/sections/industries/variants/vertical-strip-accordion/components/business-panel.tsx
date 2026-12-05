"use client";
import { useId } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { StripBusinessItem } from "../data";
import panel from "../styles/panel.module.css";
import mobile from "../styles/mobile.module.css";

interface BusinessPanelProps {
  item: StripBusinessItem;
  panelId: string;
  isActive: boolean;
}

export function BusinessPanel({ item, panelId, isActive }: BusinessPanelProps) {
  const clipId = useId();

  return (
    <div id={panelId} className={`${panel.panel} ${mobile.panel}`} aria-hidden={!isActive}>
      <div className={`${panel.panelText} ${mobile.panelText}`}>
        <div className={`${panel.panelCopy} ${mobile.panelCopy}`}>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
        <Link href={item.href} className={`${panel.learn} ${mobile.learn}`} tabIndex={isActive ? 0 : -1}>
          Learn More
          <ArrowUpRight className={panel.learnIcon} aria-hidden="true" />
        </Link>
      </div>
      <div className={`${panel.panelImage} ${mobile.panelImage}`} data-mirrored={item.mirrored ? "true" : "false"}>
        <svg viewBox="0 0 275 412" className={panel.panelSvg} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d="M0.08,0.02 C0.32,-0.01 0.68,0.05 0.92,0.01 C0.97,0 1,0.03 1,0.08 L1,0.92 C0.75,0.99 0.35,0.95 0.08,0.99 C0.03,1 0,0.97 0,0.92 L0,0.08 C0,0.04 0.03,0.02 0.08,0.02 Z" />
            </clipPath>
          </defs>
        </svg>
        <img src={item.image} alt={item.name} style={{ clipPath: `url(#${clipId})` }} />
      </div>
    </div>
  );
}

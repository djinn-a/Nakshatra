"use client";
// Single responsibility: Floating numeral card with useId-scoped radial SVG floor shadow for GranuleWhyUs.
import { useId } from "react";
import type { WhyChooseUsCardItem } from "../../../schema";
import grid from "../styles/granule-why-grid.module.css";

interface Props {
  readonly card: WhyChooseUsCardItem;
}

export function GranuleWhyCard({ card }: Readonly<Props>) {
  const uniqueId = useId();
  const gradientId = `shadow-ellipse-gradient-${uniqueId}`;

  return (
    <article className={grid.card}>
      <div className={grid.numeralStage} aria-hidden="true">
        <div className={grid.numeralClip}>
          <span className={grid.numeral}>{card.number}</span>
        </div>
        <div className={grid.shadowWrap}>
          <svg width="65" height="10" viewBox="0 0 65 10" fill="none" className={grid.shadowSvg}>
            <ellipse cx="32.5" cy="5" rx="32.5" ry="5" fill={`url(#${gradientId})`} fillOpacity="0.8" />
            <defs>
              <radialGradient id={gradientId} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32.5 5) scale(32.5 5)">
                <stop offset="0.211538" stopColor="var(--gwu-shadow-core, #9ca3af)" />
                <stop offset="1" stopColor="var(--gwu-shadow-edge, #5e676d)" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className={grid.cardCopy}>
        <h3 className={grid.cardTitle}>{card.title}</h3>
        <p className={grid.cardDesc}>{card.description}</p>
      </div>
    </article>
  );
}

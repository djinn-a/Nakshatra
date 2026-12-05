// Single responsibility: Renders the 4-pillar horizontal 3D louver strip on desktop (>= 1024px).

import { LOUVER_PILLARS } from "../constants/louver-pillars.data";
import { LouverPillarCard } from "./louver-pillar-card";

export function LouverPillarsGrid() {
  return (
    <div
      role="region"
      aria-label="Four Pillars of Living"
      className="hidden lg:flex lg:h-full lg:w-auto lg:shrink-0 lg:items-stretch lg:justify-end lg:overflow-visible"
    >
      {LOUVER_PILLARS.map((pillar, index) => (
        <LouverPillarCard key={pillar.id} pillar={pillar} index={index} />
      ))}
    </div>
  );
}


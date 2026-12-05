"use client";

import { PhaseStepper } from "./components/phase-stepper";
import { NakshatraProjectionStage } from "./components/nakshatra-projection-stage";
import { ShowcaseHeader } from "./components/showcase-header";
import { useProjectionCycle } from "./hooks/use-projection-cycle";

export { NakshatraProjectionStage } from "./components/nakshatra-projection-stage";

export function ProjectionShowcaseSection() {
  const { phase, recipeId, selectPhase, selectRecipe, setHovered } = useProjectionCycle();

  return (
    <section
      aria-label="Nakshatra Zero-Drift Projection Showcase"
      className="relative w-full overflow-hidden bg-[#05060A] px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <ShowcaseHeader />
        <PhaseStepper phase={phase} onSelectPhase={selectPhase} />
        <NakshatraProjectionStage
          phase={phase}
          recipeId={recipeId}
          onSelectRecipe={selectRecipe}
          onSelectPhase={selectPhase}
          onHoverChange={setHovered}
        />
      </div>
    </section>
  );
}


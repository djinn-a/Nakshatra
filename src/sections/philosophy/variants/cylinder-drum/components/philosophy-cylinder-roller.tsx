"use client";
// Single responsibility: Right 3D Barrel Cylinder viewport with specular sheen, spine rail, and 5 pillar items.

import type { PhilosophyTabItem } from "../constants/philosophy-types";
import { useCylinderScroll } from "../hooks/use-cylinder-scroll";
import barrelStyles from "../styles/cylinder-barrel.module.css";
import mStyles from "../styles/philosophy-mobile.module.css";
import { PhilosophyCylinderItem } from "./philosophy-cylinder-item";
import { PhilosophySpineRail } from "./philosophy-spine-rail";

export function PhilosophyCylinderRoller({ tabs }: { readonly tabs: readonly PhilosophyTabItem[] }) {
  const { stageRef, itemRefs, lineRefs, pillRefs, spineProgressRef, spineNodeRefs } = useCylinderScroll(tabs.length);

  return (
    <div className="flex w-full flex-col items-start justify-start lg:w-[54%] lg:flex-1 lg:max-w-[660px]">
      <div ref={stageRef} className={`${barrelStyles.cylinderMask} ${mStyles.mCylinderMask} relative w-full`}>
        <div aria-hidden="true" className={barrelStyles.barrelSpecular} />
        <PhilosophySpineRail tabs={tabs} spineProgressRef={spineProgressRef} spineNodeRefs={spineNodeRefs} />
        <div className={`${barrelStyles.cylinderViewport} ${mStyles.mCylinderViewport}`}>
          <div className={`${barrelStyles.cylinderWheel} ${mStyles.mCylinderWheel} flex w-full flex-col items-start justify-start gap-7 lg:block`}>
            {tabs.map((tab, index) => (
              <PhilosophyCylinderItem key={tab.id} tab={tab} index={index} itemRefs={itemRefs} lineRefs={lineRefs} pillRefs={pillRefs} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

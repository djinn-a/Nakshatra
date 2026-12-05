// Single responsibility: Renders the Phase 4 Results overlay panel with rolling odometer stats.
"use client";

import { Fragment, type RefObject } from "react";
import { BENTO_RESULTS_DATA } from "../constants/bento-results.data";
import { useStatRollTrigger } from "../hooks/use-stat-roll-trigger";
import fbStyles from "../styles/bento-fallback.module.css";
import resultsStyles from "../styles/bento-results.module.css";
import mResultsStyles from "../styles/bento-results-mobile.module.css";
import { BentoResultsStat } from "./bento-results-stat";

interface BentoResultsPanelProps { readonly sectionRef: RefObject<HTMLElement | null>; }

export function BentoResultsPanel({ sectionRef }: BentoResultsPanelProps) {
  const isTriggered = useStatRollTrigger(sectionRef);
  return (
    <div
      className={`${resultsStyles.resultsPanel} ${mResultsStyles.mResultsPanel} ${fbStyles.fbResultsPanel} flex w-full flex-col items-center justify-center rounded-2xl px-6 py-14 transition-colors duration-300 sm:px-10 lg:rounded-none lg:p-14`}
      style={{ backgroundColor: "var(--be-results-bg, #20291f)", color: "var(--be-results-fg, #ffffff)" }}
    >
      <div className={`${resultsStyles.resultsInner} ${mResultsStyles.mResultsInner} ${fbStyles.fbResultsInner} mx-auto flex w-full max-w-[1000px] flex-col items-center gap-7 sm:gap-10 lg:gap-14`}>
        <div className="flex flex-col items-center gap-2.5 text-center sm:gap-4">
          <h2 className="font-(family-name:--font-playfair) text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl lg:leading-[68px]">{BENTO_RESULTS_DATA.title}</h2>
          <p className="max-w-[520px] font-(family-name:--font-dm-sans) text-sm font-normal leading-6 sm:text-lg lg:text-xl lg:leading-8" style={{ color: "var(--be-results-muted, rgba(255,255,255,0.88))" }}>
            {BENTO_RESULTS_DATA.subtitle}
          </p>
        </div>
        <div className="flex w-full flex-col items-center justify-between gap-5 sm:gap-7 lg:flex-row lg:gap-10">
          {BENTO_RESULTS_DATA.metrics.map((metric, idx) => (
            <Fragment key={metric.id}>
              {idx > 0 && (
                <div aria-hidden="true" className="h-px w-16 shrink-0 origin-left transition-transform duration-1000 ease-out sm:w-20 lg:h-[85px] lg:w-px lg:origin-bottom" style={{ backgroundColor: "var(--be-divider, rgba(214,211,209,0.65))", transform: isTriggered ? "scale(1)" : "scale(0)", transitionDelay: `${idx * 160}ms` }} />
              )}
              <BentoResultsStat metric={metric} index={idx} isTriggered={isTriggered} />
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

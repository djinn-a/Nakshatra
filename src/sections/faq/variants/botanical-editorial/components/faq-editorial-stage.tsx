// Single responsibility: Client interactive stage managing single-open FAQ accordion state.

"use client";

import { useState } from "react";
import type { FaqConfig } from "../../../schema";
import stageStyles from "../styles/faq-stage.module.css";
import { FaqAccordionItem } from "./faq-accordion-item";
import { FaqLeftColumn } from "./faq-left-column";

interface FaqEditorialStageProps {
  readonly config: FaqConfig;
}

export function FaqEditorialStage({ config }: Readonly<FaqEditorialStageProps>) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <div className={stageStyles.stageInner}>
      <FaqLeftColumn
        eyebrow={config.eyebrow}
        showBadge={config.showBadge ?? true}
        heading={config.heading}
        subtitle={config.subtitle}
      />
      <div className={stageStyles.accordionStack}>
        {config.items.map((item, idx) => (
          <FaqAccordionItem
            key={`${item.question}-${idx}`}
            question={item.question}
            answer={item.answer}
            isOpen={openFaq === idx}
            onToggle={() => setOpenFaq((current) => (current === idx ? null : idx))}
          />
        ))}
      </div>
    </div>
  );
}

// Single responsibility: Accessible expandable FAQ accordion card with fluid grid drawer and leaf indicator.

import cardStyles from "../styles/faq-card.module.css";
import drawerStyles from "../styles/faq-drawer.module.css";
import { FaqBotanicalLeafIcon } from "./faq-botanical-leaf-icon";

interface FaqAccordionItemProps {
  readonly question: string;
  readonly answer: string;
  readonly isOpen: boolean;
  readonly onToggle: () => void;
}

export function FaqAccordionItem({ question, answer, isOpen, onToggle }: Readonly<FaqAccordionItemProps>) {
  const openAttr = isOpen ? "true" : "false";
  return (
    <article className={cardStyles.faqCard} data-open={openAttr}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className="flex w-full cursor-pointer select-none items-center justify-between gap-4 px-6 py-6 text-left sm:gap-6 sm:px-7"
      >
        <span
          className={`${cardStyles.questionText} flex-1 font-[family-name:var(--font-dm-sans)] text-base leading-[1.45] font-bold tracking-[-0.01em] sm:text-[20px] sm:font-medium`}
        >
          {question}
        </span>
        <FaqBotanicalLeafIcon isOpen={isOpen} />
      </button>
      <div className={drawerStyles.answerGrid} data-open={openAttr}>
        <div className={drawerStyles.answerInner}>
          <div className={`${drawerStyles.answerBody} px-6 pb-6 sm:px-7`} data-open={openAttr}>
            <p
              className="max-w-[64ch] font-[family-name:var(--font-dm-sans)] text-sm leading-[1.75] font-normal sm:text-[16.5px] sm:leading-[1.8]"
              style={{ color: "var(--faq-answer)" }}
            >
              {answer}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

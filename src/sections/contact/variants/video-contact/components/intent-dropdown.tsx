"use client";

// Single responsibility: Renders the zero-dependency accessible luxury dropdown for the contact form.

import { CONTACT_INTENT_ITEMS } from "../constants/contact-data";
import { useIntentDropdown } from "../hooks/use-intent-dropdown";
import styles from "../styles/contact-form.module.css";
import { IntentOptionItem } from "./intent-option-item";

interface IntentDropdownProps {
  readonly idPrefix: string;
}

export function IntentDropdown({ idPrefix }: IntentDropdownProps) {
  const { selected, isOpen, activeIdx, setActiveIdx, rootRef, btnRef, toggle, choose, onKeyDown } = useIntentDropdown();
  const listId = `${idPrefix}-intent-listbox`;
  const btnCls = `flex h-10 sm:h-12 w-full cursor-pointer items-center justify-between gap-2.5 rounded-[10px] border border-white/20 bg-white/95 px-3 sm:px-3.5 text-left transition-[border-color,box-shadow] duration-200 hover:border-[#1D4734] focus-visible:outline-2 focus-visible:outline-[#1D4734] ${isOpen ? "!border-[#1D4734] ring-2 ring-[#1D4734]/25" : ""}`;

  return (
    <div ref={rootRef} onKeyDown={onKeyDown} className="relative flex w-full flex-col items-start gap-1 text-left sm:gap-1.5">
      <label htmlFor={`${idPrefix}-intent`} className="font-[family-name:var(--font-dm-sans)] text-xs font-normal leading-4 text-white/95 sm:text-sm sm:leading-5">
        I am looking to
      </label>
      <input type="hidden" name="intent" value={selected.value} />
      <button
        ref={btnRef} id={`${idPrefix}-intent`} type="button" role="combobox"
        aria-expanded={isOpen} aria-haspopup="listbox" aria-controls={listId}
        aria-activedescendant={isOpen ? `${idPrefix}-opt-${activeIdx}` : undefined}
        onClick={toggle} className={btnCls}
      >
        <span className="flex min-w-0 items-baseline gap-2 truncate">
          <span className="font-[family-name:var(--font-dm-sans)] text-xs font-medium text-[#24251F] sm:text-sm">{selected.value}</span>
          <span className="hidden truncate font-[family-name:var(--font-dm-sans)] text-[11px] text-[#787166] sm:inline sm:text-xs">— {selected.subtitle}</span>
        </span>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48" fill="none" className={`size-4.5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "rotate-180" : ""}`}>
          <path d="M12 18C16 22 20 26 24 29.8C28 26 32 22 36 18" stroke="#CA8522" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {isOpen && (
        <ul id={listId} role="listbox" aria-label="I am looking to" className={`${styles.dropdownPanel} absolute bottom-[calc(100%+6px)] left-0 z-50 flex w-full origin-bottom flex-col gap-1 rounded-xl border border-[#DED7CA] bg-[#FCFBF8]/98 p-1.5 shadow-[0_20px_40px_-10px_rgba(29,71,52,0.25),0_4px_12px_rgba(36,37,31,0.08)] backdrop-blur-xl`}>
          {CONTACT_INTENT_ITEMS.map((item, idx) => (
            <IntentOptionItem key={item.value} id={`${idPrefix}-opt-${idx}`} item={item} idx={idx} isSelected={selected.value === item.value} isActive={activeIdx === idx} onHover={() => setActiveIdx(idx)} onSelect={() => choose(item, idx)} />
          ))}
        </ul>
      )}
    </div>
  );
}

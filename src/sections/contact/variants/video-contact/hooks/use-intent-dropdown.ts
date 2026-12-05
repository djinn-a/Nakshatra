"use client";

// Single responsibility: Manages open state, selection, keyboard navigation, and outside click for the intent dropdown.

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { CONTACT_INTENT_ITEMS, type ContactIntentItem } from "../constants/contact-data";

export function useIntentDropdown() {
  const [selected, setSelected] = useState<ContactIntentItem>(CONTACT_INTENT_ITEMS[0]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    const form = rootRef.current?.closest("form");
    const onReset = () => { setSelected(CONTACT_INTENT_ITEMS[0]); setActiveIdx(0); setIsOpen(false); };
    document.addEventListener("pointerdown", onPointerDown);
    form?.addEventListener("reset", onReset);
    return () => { document.removeEventListener("pointerdown", onPointerDown); form?.removeEventListener("reset", onReset); };
  }, []);

  const choose = (item: ContactIntentItem, idx: number) => {
    setSelected(item); setActiveIdx(idx); setIsOpen(false); btnRef.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = CONTACT_INTENT_ITEMS.length - 1;
    if (e.key === "Escape") { setIsOpen(false); btnRef.current?.focus(); }
    else if (e.key === "Tab") setIsOpen(false);
    else if (e.key === "ArrowDown") { e.preventDefault(); if (!isOpen) setIsOpen(true); else setActiveIdx((i) => (i < last ? i + 1 : 0)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (!isOpen) setIsOpen(true); else setActiveIdx((i) => (i > 0 ? i - 1 : last)); }
    else if ((e.key === "Enter" || e.key === " ") && isOpen) { e.preventDefault(); choose(CONTACT_INTENT_ITEMS[activeIdx], activeIdx); }
  };

  const toggle = () => setIsOpen((v) => {
    if (!v) setActiveIdx(CONTACT_INTENT_ITEMS.findIndex((i) => i.value === selected.value));
    return !v;
  });

  return { selected, isOpen, activeIdx, setActiveIdx, rootRef, btnRef, toggle, choose, onKeyDown };
}

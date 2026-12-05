"use client";
// Single responsibility: Multi-open FAQ accordion list with first item expanded by default.

import { useState } from "react";
import type { SplitFaqItemData } from "../constants/split-faq-defaults";
import styles from "../styles/split-faq-accordion.module.css";
import { SplitFaqItem } from "./split-faq-item";

interface Props {
  items: readonly SplitFaqItemData[];
}

export function SplitFaqAccordion({ items }: Readonly<Props>) {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(items.map((item, idx) => [item.id, idx === 0])),
  );

  const toggle = (id: string) => setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className={styles.list}>
      {items.map((item) => (
        <SplitFaqItem key={item.id} item={item} isOpen={Boolean(openItems[item.id])} onToggle={() => toggle(item.id)} />
      ))}
    </div>
  );
}

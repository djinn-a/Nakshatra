// Single responsibility: Responsive TOC (collapsible accordion <1024px, sticky scroll-spy sidebar >=1024px).
"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { BlogTocItem } from "../constants/blog-toc-types";
import { useTocScrollSpy } from "../hooks/use-toc-scroll-spy";
import navStyles from "../styles/blog-toc-nav.module.css";
import mobileStyles from "../styles/blog-toc-mobile.module.css";

interface BlogTocSidebarProps {
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  tocTitle: string;
  items: BlogTocItem[];
}

export function BlogTocSidebar({ lastUpdatedLabel, lastUpdatedDate, tocTitle, items }: Readonly<BlogTocSidebarProps>) {
  const navId = useId();
  const [open, setOpen] = useState(false);
  const { activeId, selectSection } = useTocScrollSpy(items);

  return (
    <aside className={navStyles.aside}>
      <div className={`${navStyles.meta} ${mobileStyles.desktopMeta}`}>
        <span className={navStyles.metaLabel}>{lastUpdatedLabel}</span>
        <time className={navStyles.metaDate}>{lastUpdatedDate}</time>
      </div>
      <button type="button" aria-expanded={open} aria-controls={navId} onClick={() => setOpen((v) => !v)} className={mobileStyles.mobileToggle}>
        <span className={mobileStyles.toggleMeta}>
          <span>{tocTitle}</span>
          <span className={mobileStyles.toggleSub}>{lastUpdatedLabel}: {lastUpdatedDate}</span>
        </span>
        <ChevronDown aria-hidden="true" className={`${mobileStyles.chevron} ${open ? mobileStyles.chevronOpen : ""}`} />
      </button>
      <nav id={navId} aria-label={tocTitle} className={`${navStyles.nav} ${open ? "" : mobileStyles.navHiddenMobile}`}>
        <div className={navStyles.navHeader}><h2 className={navStyles.navTitle}>{tocTitle}</h2></div>
        <ul className={navStyles.list}>
          {items.map((item) => (
            <li key={item.id}>
              <button type="button" aria-current={item.id === activeId ? "location" : undefined} onClick={() => { selectSection(item.id); setOpen(false); }} className={`${navStyles.itemBtn} ${item.id === activeId ? navStyles.itemBtnActive : ""}`}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

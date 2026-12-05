// Single responsibility: Theme-adaptive Zero-JS Sticky Editorial Lifestyle section variant.

import type { SectionRendererProps } from "@/types";
import { LIFESTYLE_DEFAULT_CONFIG, type LifestyleConfig } from "../../schema";
import { LifestyleHeader } from "./components/lifestyle-header";
import { LifestyleItem } from "./components/lifestyle-item";
import { resolveLifestyleThemeVars } from "./constants/lifestyle-theme";

export function StickyEditorialLifestyle({ config, theme, surface, resolvedTokens }: SectionRendererProps<LifestyleConfig>) {
  const c = { ...LIFESTYLE_DEFAULT_CONFIG, ...config };
  const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : LIFESTYLE_DEFAULT_CONFIG.items;
  const vars = resolveLifestyleThemeVars(theme, surface, resolvedTokens);

  return (
    <section
      id="lifestyle"
      aria-label={c.tag}
      style={vars}
      className="w-full bg-(--le-bg) px-[clamp(1.5rem,5vw,2.5rem)] py-16 transition-colors duration-300 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-[clamp(2rem,8vw,4rem)] lg:grid-cols-12">
          <LifestyleHeader tag={c.tag} titleLine1={c.titleLine1} titleLine2={c.titleLine2} description={c.description} />
          <div aria-hidden="true" className="hidden lg:col-span-1 lg:block" />
          <div className="col-span-1 flex flex-col lg:col-span-7">
            {items.map((item, index) => (
              <LifestyleItem key={`${item.id}-${index}`} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

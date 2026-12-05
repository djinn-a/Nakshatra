"use client";
// Single responsibility: Memoized O(1) React.lazy renderer for any single section variant without loading siblings.

import { lazy, memo, Suspense, type ComponentType, type ReactNode } from "react";
import type { SectionCategory, SectionRendererProps } from "@/types";
import { getSectionVariantLoader } from "./section-variant-loaders";

const LAZY_CACHE = new Map<string, ComponentType<SectionRendererProps<unknown>>>();

function resolveLazyVariant(category: string, variantId: string): ComponentType<SectionRendererProps<unknown>> | null {
  const key = `${category}:${variantId}`;
  const cached = LAZY_CACHE.get(key);
  if (cached) return cached;
  const loader = getSectionVariantLoader(category, variantId);
  if (!loader) return null;
  const LazyComp = lazy(loader) as unknown as ComponentType<SectionRendererProps<unknown>>;
  LAZY_CACHE.set(key, LazyComp);
  return LazyComp;
}

interface Props extends SectionRendererProps<unknown> {
  category: SectionCategory;
  fallback?: ReactNode;
}

export const LazySectionVariant = memo(function LazySectionVariant({ category, fallback, ...rest }: Props) {
  const Comp = resolveLazyVariant(category, rest.variantId);
  if (!Comp) return null;
  return (
    <Suspense fallback={fallback ?? <div className="min-h-[240px] w-full animate-pulse bg-white/[0.03]" />}>
      <Comp {...rest} />
    </Suspense>
  );
});

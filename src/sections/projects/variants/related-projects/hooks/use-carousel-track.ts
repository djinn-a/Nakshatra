"use client";
// Single responsibility: Manages horizontal snap-carousel active index & smooth card navigation.

import { useCallback, useRef, useState, type UIEvent } from "react";

export function useCarouselTrack() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback((event: UIEvent<HTMLDivElement>) => {
    const node = event.currentTarget;
    const cards = Array.from(node.children) as HTMLElement[];
    if (cards.length === 0) return;

    const nearestIndex = cards.reduce((nearest, card, i) => {
      const currentDist = Math.abs(card.offsetLeft - node.scrollLeft);
      const nearestDist = Math.abs(cards[nearest].offsetLeft - node.scrollLeft);
      return currentDist < nearestDist ? i : nearest;
    }, 0);
    setActiveIndex(nearestIndex);
  }, []);

  const moveTo = useCallback((index: number) => {
    const card = trackRef.current?.children?.[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  }, []);

  return { trackRef, activeIndex, handleScroll, moveTo };
}

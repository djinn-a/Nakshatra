"use client";
// Single responsibility: Same-category variant comparison selection state hook for /library Showroom.
import { useState } from "react";
import type { LibraryVariantItem } from "@/lib/library";

export function useLibraryDuel() {
  const [duelPair, setDuelPair] = useState<LibraryVariantItem[]>([]);
  const duelFirst = duelPair.length === 1 ? duelPair[0] : null;
  const toggleDuel = (item: LibraryVariantItem) =>
    setDuelPair((p) => (p.some((x) => x.key === item.key) ? p.filter((x) => x.key !== item.key) : p.length === 1 && p[0].category !== item.category ? p : [...p.slice(-1), item]));
  const getDisabledReason = (item: LibraryVariantItem) =>
    item.def.variants.length < 2 ? `Only 1 variant in ${item.categoryName}` : duelFirst && duelFirst.category !== item.category ? `Locked to ${duelFirst.categoryName} variants` : null;
  return { duelPair, duelFirst, toggleDuel, clearDuel: () => setDuelPair([]), getDisabledReason };
}

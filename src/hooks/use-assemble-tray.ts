"use client";
// Single responsibility: localStorage-persisted Assemble Tray state with cross-route sync event.

import { useCallback, useEffect, useState } from "react";
import type { SurfaceVariant } from "@/types";
import type { LibraryVariantItem, TrayItem } from "@/lib/library";

const STORAGE_KEY = "ns:assemble-tray:v1";
const SYNC_EVENT = "ns:tray-change";

function readTray(): TrayItem[] {
  if (typeof window === "undefined") return [];
  try { const raw = window.localStorage.getItem(STORAGE_KEY); return raw ? (JSON.parse(raw) as TrayItem[]) : []; }
  catch { return []; }
}

function writeTray(items: TrayItem[]) {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); window.dispatchEvent(new Event(SYNC_EVENT)); }
  catch { /* ignore quota errors */ }
}

function toTrayItem(v: LibraryVariantItem, surface: SurfaceVariant = "inherit"): TrayItem {
  return { id: `${v.category}:${v.variantId}:${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, category: v.category, variantId: v.variantId, label: v.label, categoryName: v.categoryName, surface };
}

export function useAssembleTray() {
  const [items, setItems] = useState<TrayItem[]>([]);
  useEffect(() => {
    setItems(readTray());
    const sync = () => setItems(readTray());
    window.addEventListener(SYNC_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(SYNC_EVENT, sync); window.removeEventListener("storage", sync); };
  }, []);
  const commit = useCallback((fn: (prev: TrayItem[]) => TrayItem[]) => {
    setItems((prev) => { const next = fn(prev); writeTray(next); return next; });
  }, []);
  const addItem = useCallback((v: LibraryVariantItem, surface: SurfaceVariant = "inherit") => commit((p) => [...p, toTrayItem(v, surface)]), [commit]);
  const addChain = useCallback((chain: readonly LibraryVariantItem[]) => commit((p) => [...p, ...chain.map((v) => toTrayItem(v))]), [commit]);
  const removeItem = useCallback((id: string) => commit((p) => p.filter((i) => i.id !== id)), [commit]);
  const moveItem = useCallback((from: number, to: number) => commit((p) => {
    if (to < 0 || to >= p.length) return p;
    const copy = [...p]; const [moved] = copy.splice(from, 1); copy.splice(to, 0, moved); return copy;
  }), [commit]);
  const setSurface = useCallback((id: string, surface: SurfaceVariant) => commit((p) => p.map((i) => (i.id === id ? { ...i, surface } : i))), [commit]);
  const clearTray = useCallback(() => commit(() => []), [commit]);
  const hasVariant = useCallback((cat: string, varId: string) => items.some((i) => i.category === cat && i.variantId === varId), [items]);
  return { items, addItem, addChain, removeItem, moveItem, setSurface, clearTray, hasVariant };
}

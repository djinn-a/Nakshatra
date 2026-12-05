"use client";

import { useEffect } from "react";

interface ShortcutHandlers {
  onSave: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
}

export function useStudioShortcuts(handlers: ShortcutHandlers) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === "s") { e.preventDefault(); handlers.onSave(); }
      else if (mod && e.shiftKey && e.key.toLowerCase() === "z") { e.preventDefault(); handlers.onRedo(); }
      else if (mod && e.key.toLowerCase() === "z") { e.preventDefault(); handlers.onUndo(); }
      else if (e.altKey && e.key === "ArrowUp") { e.preventDefault(); handlers.onMoveUp(); }
      else if (e.altKey && e.key === "ArrowDown") { e.preventDefault(); handlers.onMoveDown(); }
      else if (e.key === "Delete") { e.preventDefault(); handlers.onDelete(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlers]);
}

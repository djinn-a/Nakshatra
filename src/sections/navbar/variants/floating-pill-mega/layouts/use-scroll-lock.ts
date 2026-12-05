"use client";
import { useEffect } from "react";

export function useScrollLock(active: boolean, onClose: () => void, closeAtWidth?: number) {
  useEffect(() => {
    if (!active) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const handleResize = () => {
      if (closeAtWidth && window.innerWidth >= closeAtWidth) onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    if (closeAtWidth) window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      window.removeEventListener("keydown", handleKeyDown);
      if (closeAtWidth) window.removeEventListener("resize", handleResize);
    };
  }, [active, onClose, closeAtWidth]);
}

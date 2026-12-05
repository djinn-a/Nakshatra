"use client";

import { useEffect } from "react";

export function useUrlSectionSync(selectedId: string | null) {
  useEffect(() => {
    const url = new URL(window.location.href);
    if (selectedId) url.searchParams.set("section", selectedId);
    else url.searchParams.delete("section");
    window.history.replaceState(null, "", url.toString());
  }, [selectedId]);
}

import type { ReactNode } from "react";
import type { SurfaceVariant, ThemePresetId } from "@/types";
import { surfaceToCssVars } from "@/lib/theme";

interface SectionFrameProps {
  themePresetId: ThemePresetId;
  surface: SurfaceVariant;
  transparent?: boolean;
  children: ReactNode;
}

/** Applies --ns-* CSS custom properties so any swappable section view inherits Theme & Surface. */
export function SectionFrame({ themePresetId, surface, transparent = false, children }: SectionFrameProps) {
  const vars = surfaceToCssVars(themePresetId, surface);
  return (
    <div
      style={{
        ...vars,
        backgroundColor: transparent ? "transparent" : "var(--ns-bg)",
        color: "var(--ns-fg)",
        fontFamily: "var(--ns-font-body)",
      }}
      className="w-full transition-colors duration-200"
    >
      {children}
    </div>
  );
}

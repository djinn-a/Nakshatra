import type { ThemePreset } from "@/types";

export const MINIMAL_LIGHT_PRESET: ThemePreset = {
  id: "minimal-light",
  name: "Minimal Light",
  description: "Crisp neutral light canvas with high-contrast ink and indigo accent.",
  defaultSurface: "light",
  radius: "0.75rem",
  fontDisplay: "Inter, ui-sans-serif, system-ui, sans-serif",
  fontBody: "Inter, ui-sans-serif, system-ui, sans-serif",
  surfaces: {
    light: {
      bg: "#FFFFFF",
      fg: "#0F172A",
      mutedFg: "#475569",
      cardBg: "#F8FAFC",
      border: "#E2E8F0",
      accentBg: "#4F46E5",
      accentFg: "#FFFFFF",
    },
    dark: {
      bg: "#0F172A",
      fg: "#F8FAFC",
      mutedFg: "#94A3B8",
      cardBg: "#1E293B",
      border: "#334155",
      accentBg: "#6366F1",
      accentFg: "#FFFFFF",
    },
    accent: {
      bg: "#4F46E5",
      fg: "#FFFFFF",
      mutedFg: "#E0E7FF",
      cardBg: "#4338CA",
      border: "#6366F1",
      accentBg: "#FFFFFF",
      accentFg: "#312E81",
    },
  },
};
